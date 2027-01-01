import NiceModal from '@ebay/nice-modal-react'
import EmptyBox from 'assets/images/EmptyBox'
import { LinkButton } from 'components/link'
import React from 'react'
import * as ROUTES from 'constants/routes'

import {
	Accordion,
	AccordionTitle,
	Button,
	Loader,
	MultiSelectAccordionInput,
	Pagination,
} from 'components/ui'
import { CollectionsBoxesIcon, TargetIcon } from 'assets/icons/mixed'
import { NFT } from 'services/api/walletNFTsService'
import { useTranslation } from 'next-i18next/pages'
import { useWallet, WalletStatus } from '@terra-money/wallet-kit'
import { MultiSelectAccordionInputOption } from 'components/ui/multi-select-accordion-input/MultiSelectAccordionInput'
import { LoansResponse, LOAN_STATE } from 'services/api/loansService'
import { BLOCKS_PER_DAY } from 'constants/core'
import { calculateRangePercentage } from 'utils/js/calculateRangePercentage'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import useLatestBlockHeight from 'hooks/query/useLatestBlockHeight'
import { ConnectWalletModal } from 'components/shared/modals/connect-wallet-modal/ConnectWalletModal'
import LoanOfferCard from './LoanOfferCard'
import {
	AccordionContentWrapper,
	ActivityCard,
	ActivityCardEmptyContainer,
	ActivityCardEmptyTitle,
	ActivityLoadingContainer,
	SectionTitle,
} from './styled'

interface LoanOffersProps {
	allLoans?: LoansResponse
	refetch: () => void
	isLoading: boolean
	loans?: LoansResponse
	page: number
	setPage: React.Dispatch<React.SetStateAction<number>>
	statuses: MultiSelectAccordionInputOption[]
	setStatuses: React.Dispatch<
		React.SetStateAction<MultiSelectAccordionInputOption[]>
	>
	collections: MultiSelectAccordionInputOption[]
	setCollections: React.Dispatch<
		React.SetStateAction<MultiSelectAccordionInputOption[]>
	>
	statusOptions: MultiSelectAccordionInputOption[]
	loansFetched: boolean
}

function LoanOffers({
	isLoading,
	allLoans,
	loansFetched,
	refetch,
	page,
	setPage,
	loans,
	statuses,
	setStatuses,
	collections,
	setCollections,
	statusOptions,
}: LoanOffersProps) {
	const { t } = useTranslation()
	const wallet = useWallet()

	const { data: verifiedCollections } = useVerifiedCollections()

	const { data: latestBlockHeight } = useLatestBlockHeight()

	const connectWallet = () => {
		NiceModal.show(ConnectWalletModal)
	}

	const hasNoLoans = !allLoans?.total && loansFetched
	const isWalletDisconnected = wallet.status === WalletStatus.NOT_CONNECTED

	return (
		<div className='flex flex-col gap-6 pb-12'>
			<SectionTitle>{t('dashboard:loans:title')}</SectionTitle>

			{hasNoLoans ? (
				<ActivityCard>
					<ActivityCardEmptyContainer>
						<EmptyBox />

						<div className='max-w-[524px]'>
							<ActivityCardEmptyTitle>
								{t('dashboard:loans:no-offers')}
								<br />
								{t('dashboard:loans:make-offer-to-appear')}
							</ActivityCardEmptyTitle>
						</div>

						{isWalletDisconnected ? (
							<Button onClick={connectWallet} variant='gradient' size='large'>
								{t('common:connect-wallet')}
							</Button>
						) : (
							<LinkButton href={ROUTES.LOAN_LISTINGS} variant='gradient' size='large'>
								{t('dashboard:loans:explore-listings')}
							</LinkButton>
						)}
					</ActivityCardEmptyContainer>
				</ActivityCard>
			) : (
				<div className='flex min-h-[960px] flex-col items-center pb-[47px]'>
					<div className='flex w-full flex-col gap-3 md:flex-1 md:flex-row md:gap-6'>
						<div className='flex flex-1 flex-col sm:flex-row sm:gap-2 md:max-w-[308px] md:flex-col md:gap-0'>
							<div className='sm:flex-1 md:[flex:unset]'>
								<Accordion
									icon={<TargetIcon />}
									title={
										<AccordionTitle>
											{t('dashboard:loans:filters:status-label')}
										</AccordionTitle>
									}
								>
									<AccordionContentWrapper>
										<MultiSelectAccordionInput
											value={statuses}
											onChange={v => setStatuses(v)}
											accordionTitle={t('dashboard:loans:filters:status-label')}
											options={statusOptions}
										/>
									</AccordionContentWrapper>
								</Accordion>
							</div>
							<div className='sm:flex-1 md:[flex:unset]'>
								<Accordion
									icon={<CollectionsBoxesIcon />}
									title={
										<AccordionTitle>
											{t('dashboard:loans:filters:collections-label')}
										</AccordionTitle>
									}
								>
									<AccordionContentWrapper>
										<MultiSelectAccordionInput
											value={collections}
											onChange={v => setCollections(v)}
											accordionTitle={t(
												'dashboard:loans:filters:nft-collections-search-label'
											)}
											options={(verifiedCollections ?? [])?.map(
												({ collectionAddress, collectionName }) => ({
													label: collectionName,
													value: collectionAddress,
												})
											)}
											placeholder={t(
												'dashboard:loans:filters:search-collections-placeholder'
											)}
										/>
									</AccordionContentWrapper>
								</Accordion>
							</div>
						</div>

						<div className='flex flex-1 flex-col items-center justify-start'>
							<div className='grid w-full grid-cols-1 gap-x-4 gap-y-2 overflow-auto sm:gap-x-[25px] sm:gap-y-4 md:gap-x-[14px] md:gap-y-[18px]'>
								{isLoading && (
									<ActivityLoadingContainer>
										<Loader />
									</ActivityLoadingContainer>
								)}
								{!isLoading &&
									(loans?.data ?? []).map(loan => {
										const {
											loanId,
											borrower,
											loanInfo: {
												loanPreview,
												associatedAssets,
												activeOffer,
												state,
												terms,
												startBlock,
											},
										} = loan

										const defaultBlock =
											(startBlock ?? 0) +
											(activeOffer?.offerInfo?.terms?.durationInBlocks ?? 0)

										return (
											<div key={`${loanId}_${borrower}`}>
												<LoanOfferCard
													state={state}
													description={loanPreview?.cw721Coin?.description ?? ''}
													attributes={loanPreview?.cw721Coin?.attributes ?? []}
													tokenId={loanPreview?.cw721Coin?.tokenId ?? ''}
													collectionAddress={loanPreview?.cw721Coin?.collectionAddress ?? ''}
													href={`${ROUTES.LOAN_LISTING_DETAILS}?loanId=${loanId}&borrower=${borrower}`}
													nfts={(associatedAssets || [])
														.filter(nft => nft.cw721Coin)
														.map(({ cw721Coin }) => cw721Coin as NFT)}
													imageUrl={loanPreview?.cw721Coin?.imageUrl ?? []}
													name={loanPreview?.cw721Coin?.name ?? ''}
													apr={Number(
														activeOffer?.offerInfo?.terms?.interestRate ??
															terms?.interestRate ??
															0
													)}
													borrowAmount={Number(
														activeOffer?.offerInfo?.terms?.principle?.amount ??
															terms?.principle.amount ??
															0
													)}
													timeFrame={Math.floor(
														Number(
															(activeOffer?.offerInfo?.terms?.durationInBlocks ??
																terms?.durationInBlocks) / BLOCKS_PER_DAY
														)
													)}
													verified={(verifiedCollections ?? []).some(
														({ collectionAddress }) =>
															loanPreview?.cw721Coin?.collectionAddress === collectionAddress
													)}
													defaultPercentage={
														startBlock
															? calculateRangePercentage(
																	Number(latestBlockHeight) ?? 0,
																	startBlock ?? 0,
																	defaultBlock ?? 0
															  )
															: 0
													}
													daysUntilDefault={
														[LOAN_STATE.Started].includes(state)
															? (
																	((startBlock ?? 0) +
																		(activeOffer?.offerInfo?.terms?.durationInBlocks ?? 0) -
																		(Number(latestBlockHeight) ?? 0)) /
																	BLOCKS_PER_DAY
															  ).toFixed(2)
															: undefined
													}
													defaultThreshold={90}
													refetchLoan={refetch}
													loan={loan}
													collectionName={loanPreview?.cw721Coin?.collectionName || ''}
												/>
											</div>
										)
									})}
							</div>
							<div className='mt-auto pt-6'>
								<Pagination
									currentPage={page}
									pageCount={loans?.pageCount}
									setPage={setPage}
								/>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}

LoanOffers.defaultProps = {
	allLoans: undefined,
	loans: undefined,
}

export default LoanOffers
