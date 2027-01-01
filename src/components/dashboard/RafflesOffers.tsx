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
import { RafflesResponse } from 'services/api/rafflesService'
import moment from 'moment'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import { ConnectWalletModal } from 'components/shared/modals/connect-wallet-modal/ConnectWalletModal'
import {
	AccordionContentWrapper,
	ActivityCard,
	ActivityCardEmptyContainer,
	ActivityCardEmptyTitle,
	ActivityLoadingContainer,
	SectionTitle,
} from './styled'
import RaffleOfferCard from './RaffleOfferCard'

interface RaffleOffersProps {
	allRaffles?: RafflesResponse
	isLoading: boolean
	raffles?: RafflesResponse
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
	rafflesFetched: boolean
}

function RaffleOffers({
	isLoading,
	allRaffles,
	rafflesFetched,
	page,
	setPage,
	raffles,
	statuses,
	setStatuses,
	collections,
	setCollections,
	statusOptions,
}: RaffleOffersProps) {
	const { t } = useTranslation()
	const wallet = useWallet()

	const { data: verifiedCollections } = useVerifiedCollections()

	const connectWallet = () => {
		NiceModal.show(ConnectWalletModal)
	}

	const hasNoRaffles = !allRaffles?.total && rafflesFetched
	const isWalletDisconnected = wallet.status === WalletStatus.NOT_CONNECTED

	return (
		<div className='flex flex-col gap-6 pb-12'>
			<SectionTitle>{t('dashboard:raffles:title')}</SectionTitle>

			{hasNoRaffles ? (
				<ActivityCard>
					<ActivityCardEmptyContainer>
						<EmptyBox />

						<div className='max-w-[524px]'>
							<ActivityCardEmptyTitle>
								{t('dashboard:raffles:no-offers')}
								<br />
								{t('dashboard:raffles:make-offer-to-appear')}
							</ActivityCardEmptyTitle>
						</div>

						{isWalletDisconnected ? (
							<Button onClick={connectWallet} variant='gradient' size='large'>
								{t('common:connect-wallet')}
							</Button>
						) : (
							<LinkButton
								href={ROUTES.RAFFLE_LISTINGS}
								variant='gradient'
								size='large'
							>
								{t('dashboard:raffles:explore-listings')}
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
											{t('dashboard:raffles:filters:status-label')}
										</AccordionTitle>
									}
								>
									<AccordionContentWrapper>
										<MultiSelectAccordionInput
											value={statuses}
											onChange={v => setStatuses(v)}
											accordionTitle={t('dashboard:raffles:filters:status-label')}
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
											{t('dashboard:raffles:filters:collections-label')}
										</AccordionTitle>
									}
								>
									<AccordionContentWrapper>
										<MultiSelectAccordionInput
											value={collections}
											onChange={v => setCollections(v)}
											accordionTitle={t(
												'dashboard:raffles:filters:nft-collections-search-label'
											)}
											options={(verifiedCollections ?? [])?.map(
												({ collectionAddress, collectionName }) => ({
													label: collectionName,
													value: collectionAddress,
												})
											)}
											placeholder={t(
												'dashboard:raffles:filters:search-collections-placeholder'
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
									(raffles?.data ?? []).map(raffle => {
										const {
											raffleId,
											participants,

											raffleInfo: {
												raffleTicketPrice,
												raffleOptions,
												allAssociatedAssets,
												state,
											},
										} = raffle

										const ticketsSold =
											(raffleOptions?.maxParticipantNumber ?? 0) -
											(participants ?? [])
												.map(p => p.ticketNumber)
												.reduce((a, b) => a + b, 0)

										return (
											<div key={raffleId}>
												<RaffleOfferCard
													state={state}
													raffle={raffle}
													description={
														raffleOptions?.rafflePreview?.cw721Coin?.description ?? ''
													}
													attributes={
														raffleOptions?.rafflePreview?.cw721Coin?.attributes ?? []
													}
													tokenId={raffleOptions?.rafflePreview?.cw721Coin?.tokenId ?? ''}
													collectionAddress={
														raffleOptions?.rafflePreview?.cw721Coin?.collectionAddress ?? ''
													}
													href={`${ROUTES.RAFFLE_LISTING_DETAILS}?raffleId=${raffleId}`}
													nfts={(allAssociatedAssets || [])
														.filter(nft => nft.cw721Coin)
														.map(({ cw721Coin }) => cw721Coin as NFT)}
													imageUrl={raffleOptions?.rafflePreview?.cw721Coin?.imageUrl ?? []}
													name={raffleOptions?.rafflePreview?.cw721Coin?.name ?? ''}
													verified={(verifiedCollections ?? []).some(
														({ collectionAddress }) =>
															raffleOptions?.rafflePreview?.cw721Coin?.collectionAddress ===
															collectionAddress
													)}
													collectionName={
														raffleOptions?.rafflePreview?.cw721Coin?.collectionName || ''
													}
													ticketPrice={
														raffleTicketPrice?.coin?.amount ??
														raffleTicketPrice?.cw20Coin?.amount ??
														0
													}
													ticketCurrency={
														raffleTicketPrice?.coin?.currency ??
														raffleTicketPrice?.cw20Coin?.currency
													}
													ticketNumber={raffleOptions.maxParticipantNumber}
													ticketsSold={ticketsSold}
													endsIn={moment(raffleOptions?.raffleStartDate)
														.add(raffleOptions?.raffleDuration ?? 0, 'seconds')
														.toDate()}
												/>
											</div>
										)
									})}
							</div>
							<div className='mt-auto pt-6'>
								<Pagination
									currentPage={page}
									pageCount={raffles?.pageCount}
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

RaffleOffers.defaultProps = {
	allRaffles: undefined,
	raffles: undefined,
}

export default RaffleOffers
