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
import { TradesResponse } from 'services/api/tradesService'
import { WalletStatus, useWallet } from '@terra-money/wallet-kit'
import { MultiSelectAccordionInputOption } from 'components/ui/multi-select-accordion-input/MultiSelectAccordionInput'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import { ConnectWalletModal } from 'components/shared/modals/connect-wallet-modal/ConnectWalletModal'
import TradeOfferCard from './TradeOfferCard'
import {
	AccordionContentWrapper,
	ActivityCard,
	ActivityCardEmptyContainer,
	ActivityCardEmptyTitle,
	ActivityLoadingContainer,
	SectionTitle,
} from './styled'

interface TradeOffersProps {
	allTrades?: TradesResponse
	refetch: () => void
	isLoading: boolean
	trades?: TradesResponse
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
	tradesFetched: boolean
}

function TradeOffers({
	isLoading,
	allTrades,
	tradesFetched,
	refetch,
	page,
	setPage,
	trades,
	statuses,
	setStatuses,
	collections,
	setCollections,
	statusOptions,
}: TradeOffersProps) {
	const wallet = useWallet()

	const { data: verifiedCollections } = useVerifiedCollections()

	const connectWallet = () => {
		NiceModal.show(ConnectWalletModal)
	}

	const hasNoTrades = !allTrades?.total && tradesFetched
	const isWalletDisconnected = wallet.status === WalletStatus.NOT_CONNECTED

	return (
		<div className='flex flex-col gap-6 pb-12'>
			<SectionTitle>{"Trades"}</SectionTitle>

			{hasNoTrades ? (
				<ActivityCard>
					<ActivityCardEmptyContainer>
						<EmptyBox />

						<div className='max-w-[524px]'>
							<ActivityCardEmptyTitle>
								{"You don't have any offers yet."}
								<br />
								{"Make an offer on a trade for it to appear here."}
							</ActivityCardEmptyTitle>
						</div>

						{isWalletDisconnected ? (
							<Button onClick={connectWallet} variant='gradient' size='large'>
								{"Connect Wallet"}
							</Button>
						) : (
							<LinkButton href={ROUTES.TRADE_LISTINGS} variant='gradient' size='large'>
								{"Explore Trade Listings"}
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
											{"Status"}
										</AccordionTitle>
									}
								>
									<AccordionContentWrapper>
										<MultiSelectAccordionInput
											value={statuses}
											onChange={v => setStatuses(v)}
											accordionTitle={"Status"}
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
											{"Collections"}
										</AccordionTitle>
									}
								>
									<AccordionContentWrapper>
										<MultiSelectAccordionInput
											value={collections}
											onChange={v => setCollections(v)}
											accordionTitle={"NFT Collection"}
											options={(verifiedCollections ?? [])?.map(
												({ collectionAddress, collectionName }) => ({
													label: collectionName,
													value: collectionAddress,
												})
											)}
											placeholder={"Search collections..."}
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
									(trades?.data ?? []).map(trade => {
										const {
											tradeId,
											tradeInfo: {
												additionalInfo,
												associatedAssets,
												whitelistedUsers,
												state,
											},
										} = trade
										return (
											<div key={tradeId}>
												<TradeOfferCard
													refetchTrade={refetch}
													trade={trade}
													state={state}
													description={
														additionalInfo?.tradePreview?.cw721Coin?.description ?? ''
													}
													attributes={
														additionalInfo?.tradePreview?.cw721Coin?.attributes ?? []
													}
													tokenId={additionalInfo?.tradePreview?.cw721Coin?.tokenId ?? ''}
													collectionAddress={
														additionalInfo?.tradePreview?.cw721Coin?.collectionAddress ?? ''
													}
													href={`${ROUTES.TRADE_LISTING_DETAILS}?tradeId=${tradeId}`}
													nfts={(associatedAssets || [])
														.filter(nft => nft.cw721Coin)
														.map(({ cw721Coin }) => cw721Coin as NFT)}
													lookingFor={additionalInfo?.lookingFor ?? []}
													imageUrl={additionalInfo?.tradePreview?.cw721Coin?.imageUrl ?? []}
													name={additionalInfo?.tradePreview?.cw721Coin?.name ?? ''}
													verified={(verifiedCollections ?? []).some(
														({ collectionAddress }) =>
															additionalInfo?.tradePreview?.cw721Coin?.collectionAddress ===
															collectionAddress
													)}
													isPrivate={(whitelistedUsers || []).length > 0}
													collectionName={
														additionalInfo?.tradePreview?.cw721Coin?.collectionName || ''
													}
													hasLookingFor
												/>
											</div>
										)
									})}
							</div>
							<div className='mt-auto pt-6'>
								<Pagination
									currentPage={page}
									pageCount={trades?.pageCount}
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


export default TradeOffers
