import React from 'react'
import { yupResolver } from '@hookform/resolvers/yup'
import { useRouter } from 'next/router'
import { useTranslation } from 'next-i18next/pages'
import NiceModal from '@ebay/nice-modal-react'

import {
	Button,
	Card,
	DescriptionCard,
	DescriptionCardItem,
	Loader,
	AttributeCard as PrimaryAttributeCard,
} from 'components/ui'

import { makeStaticPaths, makeStaticProps } from 'lib/getStatic'
import moment from 'moment'

import {
	HorizontalLoanLine,
	Row,
	VerticalLoanLine,
} from 'components/loan-listing-details'

import {
	ArrowLeftIcon,
	AvatarIcon,
	CalendarIcon,
	WalletIcon,
} from 'assets/icons/mixed'
import useHeaderActions from 'hooks/useHeaderActions'
import * as ROUTES from 'constants/routes'
import { NFT } from 'services/api/walletNFTsService'
import { LoanOffersService } from 'services/api'
import { asyncAction } from 'utils/js/asyncAction'

import {
	ViewNFTsModalProps,
	ViewNFTsModalResult,
	ViewNFTsModal,
	TxBroadcastingModal,
	ModalTitle,
} from 'components/shared'

import NFTPreviewImages from 'components/shared/nft-preview-images/NFTPreviewImages'
import useFavoriteLoans from 'hooks/query/useFavoriteLoans'
import useFavoriteLoanMutations from 'hooks/query/useFavoriteLoanMutations'
import useLoanDetail from 'hooks/query/useLoanDetail'
import { FormProvider, useForm } from 'react-hook-form'

import { Coin } from 'types'
import { CreateListingHeader } from 'components/shared/header-actions/CreateListingHeader'
import { LoanOfferForm } from 'types/loan/types'
import Offer from 'components/loan-offer/Offer'
import { LoanDetailsStepSchema } from 'constants/validation-schemas/loan'
import { LoansContract } from 'services/blockchain'
import SubmitLoanOfferModal, {
	SubmitLoanOfferModalProps,
} from 'components/loan-offer/modals/submit-loan-offer-modal/SubmitLoanOfferModal'
import { SubmitLoanOfferSuccessModal } from 'components/loan-offer/modals'
import { ImageRow } from 'components/shared/trade'
import { LayoutContainer, Page } from 'components/layout'
import { LinkButton } from 'components/link'
import { getNetworkName } from 'utils/blockchain/terraUtils'

const getStaticProps = makeStaticProps(['common', 'loan-listings', 'loan'])
const getStaticPaths = makeStaticPaths()

export { getStaticPaths, getStaticProps }

export default function LoanCounter() {
	const { t } = useTranslation(['common', 'loan-listings'])

	const route = useRouter()

	const networkName = getNetworkName()

	const { loanId, borrower } = route.query ?? {}

	const { toggleFavoriteLoan } = useFavoriteLoanMutations()

	const { data: loan, isLoading } = useLoanDetail(loanId, borrower)

	const { data: favoriteLoans } = useFavoriteLoans()

	const { loanInfo } = loan ?? {}

	const [loanPreview, setLoanPreview] = React.useState<{
		coin?: Coin
		cw721Coin?: NFT
		cw1155Coin?: any
	} | null>(null)

	React.useEffect(() => {
		if (loan) {
			setLoanPreview(loanInfo?.loanPreview ?? null)
		}
	}, [loan])

	useHeaderActions(<CreateListingHeader href={ROUTES.LOAN_CREATE_LISTING} />)

	const formMethods = useForm<LoanOfferForm>({
		mode: 'all',
		resolver: yupResolver(LoanDetailsStepSchema),
		defaultValues: {
			tokenName: 'Luna',
		},
	})

	const handleViewAllNFTs = async () => {
		if (!loan) {
			return
		}
		const [, result] = await asyncAction<ViewNFTsModalResult>(
			NiceModal.show(ViewNFTsModal, {
				nfts: (loan?.loanInfo.associatedAssets ?? [])
					.filter(({ cw721Coin }) => cw721Coin)
					.map(({ cw721Coin }) => cw721Coin),
				title: t('common:all-nfts'),
			} as ViewNFTsModalProps)
		)

		if (result) {
			setLoanPreview(oldPrev => ({ ...oldPrev, cw721Coin: result.nft }))
		}
	}

	const onSubmit = async ({
		tokenAmount,
		tokenName,
		interestRate,
		loanPeriod,
		comment,
	}) => {
		if (!loanId) {
			return
		}

		await NiceModal.show(SubmitLoanOfferModal, {
			loan,
			tokenAmount,
			tokenName,
			interestRate,
			loanPeriod,
			comment,
		} as SubmitLoanOfferModalProps)

		const loanOfferResult: {
			globalOfferId: string
		} = await NiceModal.show(TxBroadcastingModal, {
			transactionAction: LoansContract.makeLoanOffer(
				loanId as string,
				borrower as string,
				loanPeriod,
				interestRate,
				tokenAmount,
				comment
			),
			closeOnFinish: true,
		})

		formMethods.reset()

		await Promise.all([
			NiceModal.show(SubmitLoanOfferSuccessModal, {
				loan,
			}),
			LoanOffersService.getLoanOffer(networkName, loanOfferResult.globalOfferId),
		])
	}

	const liked = Boolean(
		(favoriteLoans ?? []).find(favoriteLoan =>
			favoriteLoan.loans.some(favLoan => favLoan.id === loan?.id)
		)
	)

	const toggleLike = () => {
		toggleFavoriteLoan(loanId as string, `${borrower}`, liked)
	}

	return (
		<Page title={t('title')}>
			<LayoutContainer>
				<FormProvider {...formMethods}>
					<form onSubmit={formMethods.handleSubmit(onSubmit)}>
						<div className='mb-12 flex flex-col overflow-auto'>
							{!isLoading ? (
								<>
									<div className='flex justify-start py-[22px]'>
										<LinkButton
											href={`${ROUTES.LOAN_LISTING_DETAILS}?loanId=${loanId}&borrower=${borrower}`}
											className='h-10 p-[13px]'
											variant='secondary'
											startIcon={<ArrowLeftIcon />}
										>
											{t('loan-listings:back-to-listing')}
										</LinkButton>
									</div>
									<Row>
										<ModalTitle>{t('loan-listings:loan-counter.title')}</ModalTitle>
									</Row>
									<div className='flex flex-col md:flex-row'>
										<div className='order-1 flex flex-1 md:order-3'>
											<div className='w-full'>
												<Offer />
											</div>
										</div>
										<div className='order-2 my-2.5 block w-full md:hidden'>
											<HorizontalLoanLine />
										</div>

										<div className='order-2 hidden min-h-full md:block'>
											<VerticalLoanLine />
										</div>

										<Card className='order-3 flex-1 flex-col p-3 md:order-1'>
											<div className='flex-1'>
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
												{Boolean(loanPreview?.cw721Coin?.attributes?.length) && (
													<Row>
														<div className='flex flex-wrap gap-[4.3px]'>
															{(loanPreview?.cw721Coin?.attributes ?? []).map(attribute => (
																<PrimaryAttributeCard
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
														<DescriptionCardItem style={{ background: '#012539' }}>
															<div className='flex items-center'>
																<AvatarIcon />
																<div className='ml-[3px] flex-1'>
																	{`''${loanInfo?.comment ?? ''}''`}
																</div>
															</div>
														</DescriptionCardItem>
														<DescriptionCardItem style={{ background: '#012539' }}>
															<WalletIcon width='20px' height='20px' color='#FFFFFF' />
															<div className='ml-[9px] flex-1'>{borrower ?? ''}</div>
														</DescriptionCardItem>
														<DescriptionCardItem style={{ background: '#012539' }}>
															<CalendarIcon width='20px' height='20px' color='#FFFFFF' />
															<div className='ml-[9px] flex-1'>
																{t(`loan-listings:listed`, {
																	listed: moment(loanInfo?.listDate ?? '').fromNow(),
																})}
															</div>
														</DescriptionCardItem>
													</DescriptionCard>
												</Row>
											</div>
										</Card>
									</div>
								</>
							) : (
								<div className='flex h-screen items-center justify-center'>
									<Loader />
								</div>
							)}
						</div>
					</form>
				</FormProvider>
			</LayoutContainer>
		</Page>
	)
}
