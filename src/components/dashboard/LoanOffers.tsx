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
import { useWallet, WalletStatus } from '@terra-money/wallet-kit'
import { MultiSelectAccordionInputOption } from 'components/ui/multi-select-accordion-input/MultiSelectAccordionInput'
import { LoansResponse, LOAN_STATE } from 'services/api/loansService'
import { BLOCKS_PER_DAY } from 'constants/core'
import { calculateRangePercentage } from 'utils/js/calculateRangePercentage'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import useLatestBlockHeight from 'hooks/query/useLatestBlockHeight'
import { ConnectWalletModal } from 'components/shared/modals/connect-wallet-modal/ConnectWalletModal'
import LoanOfferCard from './LoanOfferCard'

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
			<div className='font-body text-[26px] font-semibold leading-6'>Loans</div>

			{hasNoLoans ? (
				<div className='flex flex-1 flex-col rounded-panel bg-dark400 px-8 shadow-small sm:px-4.5'>
					<div className='flex h-[448px] flex-col items-center justify-center gap-4 sm:h-[472px] sm:gap-6'>
						<EmptyBox />

						<div className='max-w-[524px]'>
							<div className='flex items-center text-center font-body text-base font-normal leading-6 text-gray1000 sm:text-2xl sm:leading-8'>
								{"You don't have any offers yet."}
								<br />
								Make an offer on a trade for it to appear here.
							</div>
						</div>

						{isWalletDisconnected ? (
							<Button onClick={connectWallet} variant='gradient' size='large'>
								Connect Wallet
							</Button>
						) : (
							<LinkButton href={ROUTES.LOAN_LISTINGS} variant='gradient' size='large'>
								Explore Loan Listings
							</LinkButton>
						)}
					</div>
				</div>
			) : (
				<div className='flex min-h-[960px] flex-col items-center pb-12'>
					<div className='flex w-full flex-col gap-3 md:flex-1 md:flex-row md:gap-6'>
						<div className='flex flex-1 flex-col sm:flex-row sm:gap-2 md:max-w-[308px] md:flex-col md:gap-0'>
							<div className='sm:flex-1 md:[flex:unset]'>
								<Accordion
									icon={<TargetIcon />}
									title={<AccordionTitle>Status</AccordionTitle>}
								>
									<div className='mb-2 flex-1'>
										<MultiSelectAccordionInput
											value={statuses}
											onChange={v => setStatuses(v)}
											accordionTitle='Status'
											options={statusOptions}
										/>
									</div>
								</Accordion>
							</div>
							<div className='sm:flex-1 md:[flex:unset]'>
								<Accordion
									icon={<CollectionsBoxesIcon />}
									title={<AccordionTitle>Collections</AccordionTitle>}
								>
									<div className='mb-2 flex-1'>
										<MultiSelectAccordionInput
											value={collections}
											onChange={v => setCollections(v)}
											accordionTitle='NFT Collection'
											options={(verifiedCollections ?? [])?.map(
												({ collectionAddress, collectionName }) => ({
													label: collectionName,
													value: collectionAddress,
												}),
											)}
											placeholder='Search collections...'
										/>
									</div>
								</Accordion>
							</div>
						</div>

						<div className='flex flex-1 flex-col items-center justify-start'>
							<div className='grid w-full grid-cols-1 gap-x-4 gap-y-2 overflow-auto sm:gap-x-6 sm:gap-y-4 md:gap-x-3.5 md:gap-y-4.5'>
								{isLoading && (
									<div className='flex h-[448px] min-h-[1003px] items-center justify-center gap-4 sm:h-[472px] sm:gap-6'>
										<Loader />
									</div>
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
															0,
													)}
													borrowAmount={Number(
														activeOffer?.offerInfo?.terms?.principle?.amount ??
															terms?.principle.amount ??
															0,
													)}
													timeFrame={Math.floor(
														Number(
															(activeOffer?.offerInfo?.terms?.durationInBlocks ??
																terms?.durationInBlocks) / BLOCKS_PER_DAY,
														),
													)}
													verified={(verifiedCollections ?? []).some(
														({ collectionAddress }) =>
															loanPreview?.cw721Coin?.collectionAddress === collectionAddress,
													)}
													defaultPercentage={
														startBlock
															? calculateRangePercentage(
																	Number(latestBlockHeight) ?? 0,
																	startBlock ?? 0,
																	defaultBlock ?? 0,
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

export default LoanOffers
