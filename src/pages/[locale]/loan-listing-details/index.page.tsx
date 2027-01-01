import React from 'react'
import moment from 'moment'
import { useTranslation } from 'next-i18next/pages'
import NiceModal from '@ebay/nice-modal-react'
import { sample } from 'lodash'
import { useRouter } from 'next/router'
import { useQueryClient } from '@tanstack/react-query'

import {
	AttributeCard as UIAttributeCard,
	BlueWarning,
	Button,
	DescriptionCard,
	DescriptionCardItem,
	Loader,
} from 'components/ui'

import { makeStaticPaths, makeStaticProps } from 'lib/getStatic'

import {
	Row,
	AttributeCard,
	AttributeName,
	AttributeValue,
	AttributesCard,
	OwnerName,
	OwnerAvatarImg,
	ParticipantsTitle,
	LoanHeaderActionsRow,
	LoanListingsYouMightLike,
	LoanOffersTable,
} from 'components/loan-listing-details'

import {
	AvatarIcon,
	CalendarIcon,
	LunaIcon,
	WalletIcon,
} from 'assets/icons/mixed'
import useHeaderActions from 'hooks/useHeaderActions'
import { NFT } from 'services/api/walletNFTsService'
import { asyncAction } from 'utils/js/asyncAction'

import useAddress from 'hooks/useAddress'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import useFavoriteLoans from 'hooks/query/useFavoriteLoans'
import useFavoriteLoanMutations from 'hooks/query/useFavoriteLoanMutations'
import useLoanDetail from 'hooks/query/useLoanDetail'
import useLatestBlockHeight from 'hooks/query/useLatestBlockHeight'
import { LOAN_OFFERS } from 'constants/useQueryKeys'
import useNameService from 'hooks/useNameService'
import { CreateListingHeader } from 'components/shared/header-actions/CreateListingHeader'
import { LOAN_STATE } from 'services/api/loansService'
import { fromIPFSImageURLtoImageURL } from 'utils/blockchain/ipfs'
import { BLOCKS_PER_DAY } from 'constants/core'
import { amountConverter } from 'utils/blockchain/terraUtils'

import * as ROUTES from 'constants/routes'
import { LoansContract } from 'services/blockchain'
import FundLoanOfferModal, {
	FundLoanOfferModalResult,
} from 'components/loan-listing-details/modals/fund-loan-modal/FundLoanModal'
import { DescriptionRow, ImageRow } from 'components/shared/trade'
import {
	NFTPreviewImages,
	TxBroadcastingModal,
	ViewNFTsModal,
	ViewNFTsModalProps,
	ViewNFTsModalResult,
} from 'components/shared'
import { LayoutContainer, Page } from 'components/layout'
import { LinkButton } from 'components/link'

const getStaticProps = makeStaticProps(['common', 'loan-listings'])
const getStaticPaths = makeStaticPaths()

export { getStaticPaths, getStaticProps }

export default function LoanListingDetails() {
	const { t } = useTranslation(['common', 'loan-listings'])

	const route = useRouter()

	const myAddress = useAddress()

	const queryClient = useQueryClient()

	const { loanId, borrower } = route.query ?? {}

	const { toggleFavoriteLoan } = useFavoriteLoanMutations()

	const { data: verifiedCollections } = useVerifiedCollections()

	const {
		data: loan,
		isLoading,
		refetch,
	} = useLoanDetail(loanId, borrower, {
		refetchInterval: 60 * 1000,
	})

	const { data: latestBlockHeight } = useLatestBlockHeight()

	const { data: favoriteLoans } = useFavoriteLoans()

	const [ownerInfo] = useNameService(loan?.borrower ? [loan?.borrower] : [])

	const acceptedLoanOffer = loan?.loanInfo?.activeOffer ?? null

	const { loanInfo, id } = loan ?? {}
	const { comment } = loanInfo ?? {}

	const [loanPreview, setLoanPreview] = React.useState<{
		cw721Coin?: NFT
		cw1155Coin?: any
	} | null>(null)

	React.useEffect(() => {
		if (loan) {
			setLoanPreview(loanInfo?.loanPreview ?? null)
		}
	}, [loan])

	useHeaderActions(<CreateListingHeader href={ROUTES.LOAN_CREATE_LISTING} />)

	const handleViewAllNFTs = async () => {
		if (!loan) {
			return
		}
		const [, result] = await asyncAction<ViewNFTsModalResult>(
			NiceModal.show(ViewNFTsModal, {
				nfts: (loanInfo?.associatedAssets ?? [])
					.filter(({ cw721Coin }) => cw721Coin)
					.map(({ cw721Coin }) => cw721Coin),
				title: t('common:all-nfts'),
			} as ViewNFTsModalProps)
		)

		if (result) {
			setLoanPreview(oldPrev => ({ ...oldPrev, cw721Coin: result.nft }))
		}
	}

	const liked = Boolean(
		(favoriteLoans ?? []).find(favoriteLoan =>
			favoriteLoan.loans.some(favLoan => favLoan.id === Number(id))
		)
	)

	const fundLoan = async () => {
		if (!loan) {
			return
		}

		const [, result] = await asyncAction<FundLoanOfferModalResult>(
			NiceModal.show(FundLoanOfferModal, {
				loan,
			})
		)

		if (result) {
			const fundLoanResponse = await NiceModal.show(TxBroadcastingModal, {
				transactionAction: LoansContract.fundLoan(
					loan.loanId,
					borrower as string,
					loan?.loanInfo?.terms?.principle?.amount,
					result.comment
				),
				closeOnFinish: true,
			})

			if (fundLoanResponse) {
				await refetch()
				await queryClient.refetchQueries([LOAN_OFFERS])
			}
		}
	}

	const repayLoan = async () => {
		if (!loan) {
			return
		}

		if (!acceptedLoanOffer) {
			return
		}

		const repayLoanResponse = await NiceModal.show(TxBroadcastingModal, {
			transactionAction: LoansContract.repayBorrowedFunds(
				loan.loanId,
				acceptedLoanOffer?.offerInfo?.terms?.totalAmountToRepay
			),
			closeOnFinish: true,
		})

		if (repayLoanResponse) {
			refetch()
		}
	}

	const withdrawDefaultedLoan = async () => {
		if (!loan) {
			return
		}

		const withdrawDefaultedResponse = await NiceModal.show(TxBroadcastingModal, {
			transactionAction: LoansContract.withdrawDefaultedLoan(
				loan.loanId,
				borrower as string
			),
			closeOnFinish: true,
		})

		if (withdrawDefaultedResponse) {
			refetch()
		}
	}

	const toggleLike = () => {
		toggleFavoriteLoan(loanId as string, borrower as string, liked)
	}

	const ownerName =
		ownerInfo?.extension?.publicName ?? ownerInfo?.extension?.name

	const isMyLoan = loan?.borrower === myAddress

	return (
		<Page title={t('title')}>
			<LayoutContainer>
				{!isLoading ? (
					<>
						<LoanHeaderActionsRow loan={loan} />
						<Row>
							{![LOAN_STATE.Published].includes(loanInfo?.state as LOAN_STATE) && (
								<BlueWarning className='h-[49px] w-full'>
									{t('loan-listings:item-not-available')}
								</BlueWarning>
							)}
						</Row>

						<div className='flex flex-col gap-0 md:flex-row md:gap-8'>
							<div className='flex-1 md:w-[491px] md:flex-none'>
								<ImageRow
									nft={loanPreview?.cw721Coin}
									imageUrl={loanPreview?.cw721Coin?.imageUrl ?? []}
									onLike={toggleLike}
									liked={liked}
								/>

								<Row>
									<Button fullWidth variant='dark' onClick={handleViewAllNFTs}>
										<div className='flex items-center'>
											<NFTPreviewImages
												nfts={(loanInfo?.associatedAssets ?? [])
													.filter(asset => asset.cw721Coin)
													.map(({ cw721Coin }) => cw721Coin as NFT)}
											/>
											<div>{t('loan-listings:view-all-nfts')}</div>
										</div>
									</Button>
								</Row>
							</div>
							<div className='flex-1'>
								<Row>
									<DescriptionRow
										isPrivate={false}
										name={loanPreview?.cw721Coin?.name}
										collectionName={loanPreview?.cw721Coin?.collectionName ?? ''}
										verified={(verifiedCollections ?? []).some(
											({ collectionAddress }) =>
												loanPreview?.cw721Coin?.collectionAddress === collectionAddress
										)}
									/>
								</Row>
								{Boolean(loanPreview?.cw721Coin?.attributes?.length) && (
									<Row>
										<div className='flex flex-wrap gap-[4.3px]'>
											{(loanPreview?.cw721Coin?.attributes ?? []).map(attribute => (
												<UIAttributeCard
													key={JSON.stringify(attribute)}
													name={attribute.traitType}
													value={attribute.value}
												/>
											))}
										</div>
									</Row>
								)}
								<Row>
									<DescriptionCard>
										<DescriptionCardItem>
											<div className='flex items-center'>
												<div className='h-6 w-6 overflow-hidden rounded'>
													{ownerInfo?.extension?.image ? (
														<OwnerAvatarImg
															src={fromIPFSImageURLtoImageURL(ownerInfo?.extension?.image)}
														/>
													) : (
														<AvatarIcon width='100%' height='100%' />
													)}
												</div>
												{ownerName && (
													<div className='ml-1'>
														<OwnerName>{ownerName}</OwnerName>
													</div>
												)}
												<div className='ml-1 flex-1'>{`''${comment ?? ''}''`}</div>
											</div>
										</DescriptionCardItem>
										<DescriptionCardItem>
											<WalletIcon width='20px' height='20px' color='#fff' />
											<div className='ml-[9px] flex-1'>{borrower ?? ''}</div>
										</DescriptionCardItem>
										<DescriptionCardItem>
											<CalendarIcon width='20px' height='20px' color='#fff' />
											<div className='ml-[9px] flex-1'>
												{moment(loan?.loanInfo?.listDate).fromNow()}
											</div>
										</DescriptionCardItem>
									</DescriptionCard>
								</Row>

								<Row>
									<AttributesCard>
										<AttributeCard>
											<AttributeName>{t('loan-listings:loan-period')}</AttributeName>
											<AttributeValue>
												{t('loan-listings:days', {
													count: Math.floor(
														(acceptedLoanOffer?.offerInfo?.terms?.durationInBlocks ??
															loanInfo?.terms?.durationInBlocks ??
															0) / BLOCKS_PER_DAY
													),
												})}
											</AttributeValue>
										</AttributeCard>
										<AttributeCard>
											<AttributeName>
												{t('loan-listings:blocks-until-default')}
											</AttributeName>
											<AttributeValue>
												{loanInfo?.startBlock
													? t('loan-listings:blocks-estimated', {
															count:
																(loanInfo?.startBlock ?? 0) +
																(acceptedLoanOffer?.offerInfo?.terms?.durationInBlocks ?? 0) -
																(Number(latestBlockHeight) ?? 0),
													  })
													: '-'}
											</AttributeValue>
										</AttributeCard>
										<AttributeCard>
											<AttributeName>
												{t('loan-listings:days-until-default')}
											</AttributeName>
											<AttributeValue>
												{loanInfo?.startBlock
													? t('loan-listings:days-estimated', {
															estimated: (
																((loanInfo?.startBlock ?? 0) +
																	(acceptedLoanOffer?.offerInfo?.terms?.durationInBlocks ?? 0) -
																	(Number(latestBlockHeight) ?? 0)) /
																BLOCKS_PER_DAY
															).toFixed(2),
													  })
													: '-'}
											</AttributeValue>
										</AttributeCard>
										<AttributeCard>
											<AttributeName>{t('loan-listings:loan-amount')}</AttributeName>
											<AttributeValue>
												{t('loan-listings:loan-principle', {
													amount:
														acceptedLoanOffer?.offerInfo?.terms?.principle?.amount ??
														loanInfo?.terms?.principle?.amount,
													currency:
														acceptedLoanOffer?.offerInfo?.terms?.principle?.currency ??
														loanInfo?.terms?.principle?.currency,
												})}

												<div className='ml-2'>
													<LunaIcon />
												</div>
											</AttributeValue>
										</AttributeCard>
										<AttributeCard>
											<AttributeName>{t('loan-listings:interest-rate-apr')}</AttributeName>
											<AttributeValue>
												{t('common:percentage', {
													value:
														acceptedLoanOffer?.offerInfo?.terms?.interestRate ??
														loanInfo?.terms?.interestRate ??
														0,
												})}
											</AttributeValue>
										</AttributeCard>
										<AttributeCard>
											<AttributeName>{t('loan-listings:repayment-amount')}</AttributeName>
											<AttributeValue>
												{t('loan-listings:loan-repayment', {
													amount: amountConverter.default
														.blockchainValueToUserFacing(
															acceptedLoanOffer?.offerInfo?.terms?.totalAmountToRepay ??
																loanInfo?.terms?.totalAmountToRepay ??
																0
														)
														.toFixed(3),
													currency:
														acceptedLoanOffer?.offerInfo?.terms?.principle?.currency ??
														loanInfo?.terms?.principle?.currency ??
														'',
												})}
												<div className='ml-2'>
													<LunaIcon />
												</div>
											</AttributeValue>
										</AttributeCard>
									</AttributesCard>
								</Row>

								{isMyLoan &&
									acceptedLoanOffer &&
									[LOAN_STATE.Started].includes(
										loan?.loanInfo?.state ?? ('' as LOAN_STATE)
									) && (
										<Row>
											<Button
												size='extraLarge'
												fullWidth
												variant='gradient'
												onClick={repayLoan}
											>
												<div>{t('loan-listings:repay-loan')}</div>
											</Button>
										</Row>
									)}

								{!isMyLoan &&
									[LOAN_STATE.PendingDefault].includes(
										loan?.loanInfo?.state as LOAN_STATE
									) &&
									loan?.loanInfo?.activeOffer?.offerInfo?.lender === myAddress && (
										<Row>
											<Button
												size='extraLarge'
												fullWidth
												variant='gradient'
												onClick={withdrawDefaultedLoan}
											>
												<div>{t('loan-listings:withdraw')}</div>
											</Button>
										</Row>
									)}

								{!isMyLoan &&
									[LOAN_STATE.Published].includes(
										loan?.loanInfo?.state ?? ('' as LOAN_STATE)
									) && (
										<Row className='gap-2 flex-col md:flex-row'>
											<Button
												size='extraLarge'
												fullWidth
												variant='gradient'
												onClick={fundLoan}
											>
												<div>{t('loan-listings:fund-loan')}</div>
											</Button>
											<LinkButton
												href={`${ROUTES.LOAN_OFFER}?loanId=${loanId}&borrower=${borrower}`}
												size='extraLarge'
												fullWidth
												variant='dark'
											>
												<div>{t('loan-listings:make-offer')}</div>
											</LinkButton>
										</Row>
									)}
							</div>
						</div>

						<Row>
							<div className='flex flex-1 flex-col'>
								<div className='py-2'>
									<ParticipantsTitle>
										{t('loan-listings:loan-offers.title')}
									</ParticipantsTitle>
								</div>
								<LoanOffersTable refetchLoan={refetch} loan={loan} />
							</div>
						</Row>
						<LoanListingsYouMightLike
							search={
								loanPreview?.cw721Coin?.collectionName ??
								sample(verifiedCollections ?? [])?.collectionName ??
								''
							}
							loan={loan}
						/>
					</>
				) : (
					<div className='flex h-screen items-center justify-center'>
						<Loader />
					</div>
				)}
			</LayoutContainer>
		</Page>
	)
}
