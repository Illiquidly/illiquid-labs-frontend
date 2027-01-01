import React from 'react'
import { useRouter } from 'next/router'
import { useTranslation } from 'next-i18next/pages'
import NiceModal from '@ebay/nice-modal-react'
import moment from 'moment'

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
	RaffleHeaderActionsRow,
	RaffleParticipantsTable,
	RaffleListingsYouMightLike,
	AttributeCard,
	AttributeName,
	AttributeValue,
	AttributesCard,
	OwnerName,
	OwnerAvatarImg,
	ParticipantsTitle,
	AttributeDescription,
} from 'components/raffle-listing-details'

import {
	AvatarIcon,
	CalendarIcon,
	LunaIcon,
	WalletIcon,
} from 'assets/icons/mixed'
import useHeaderActions from 'hooks/useHeaderActions'
import { NFT } from 'services/api/walletNFTsService'
import { isNaN, sample } from 'lodash'
import { asyncAction } from 'utils/js/asyncAction'

import useAddress from 'hooks/useAddress'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import useFavoriteRaffles from 'hooks/query/useFavoriteRaffles'
import useFavoriteRaffleMutations from 'hooks/query/useFavoriteRaffleMutations'
import useRaffleDetail from 'hooks/query/useRaffleDetail'
import NFTPreviewImages from 'components/shared/nft-preview-images/NFTPreviewImages'
import { RAFFLE_STATE } from 'services/api/rafflesService'
import { CreateListingHeader } from 'components/shared/header-actions/CreateListingHeader'
import * as ROUTES from 'constants/routes'
import { RafflesContract } from 'services/blockchain'
import BuyTicketModal, {
	BuyTicketModalResult,
} from 'components/raffle-listing-details/modals/buy-ticket-modal/BuyTicketModal'
import useNameService from 'hooks/useNameService'
import { fromIPFSImageURLtoImageURL } from 'utils/blockchain/ipfs'
import BuyRaffleReviewModal from 'components/raffle-listing-details/modals/buy-raffle-review-modal/BuyRaffleReviewModal'
import { DrandService } from 'services/api/drandService'
import {
	TxBroadcastingModal,
	ViewNFTsModal,
	ViewNFTsModalProps,
	ViewNFTsModalResult,
} from 'components/shared'
import { DescriptionRow, ImageRow } from 'components/shared/trade'
import { LayoutContainer, Page } from 'components/layout'

const getStaticProps = makeStaticProps(['common', 'raffle-listings'])
const getStaticPaths = makeStaticPaths()

export { getStaticPaths, getStaticProps }

export default function ListingDetails() {
	const { t } = useTranslation(['common', 'raffle-listings'])

	const route = useRouter()

	const myAddress = useAddress()

	const { raffleId, randomnessProvider } = route.query ?? {}

	const { toggleFavoriteRaffle } = useFavoriteRaffleMutations()

	const { data: verifiedCollections } = useVerifiedCollections()

	const {
		data: raffle,
		isLoading,
		refetch,
	} = useRaffleDetail(raffleId, {
		refetchInterval: 60 * 1000,
	})

	const { data: favoriteRaffles } = useFavoriteRaffles()

	const [ownerInfo] = useNameService(
		raffle?.raffleInfo?.owner ? [raffle?.raffleInfo?.owner] : []
	)

	const { raffleInfo } = raffle ?? {}
	const { raffleOptions } = raffleInfo ?? {}

	const [rafflePreview, setRafflePreview] = React.useState<{
		cw721Coin?: NFT
		cw1155Coin?: any
	} | null>(null)

	React.useEffect(() => {
		if (raffle) {
			setRafflePreview(raffleOptions?.rafflePreview ?? null)
		}
	}, [raffle])

	useHeaderActions(<CreateListingHeader href={ROUTES.RAFFLE_CREATE_LISTING} />)

	const handleViewAllNFTs = async () => {
		if (!raffle) {
			return
		}
		const [, result] = await asyncAction<ViewNFTsModalResult>(
			NiceModal.show(ViewNFTsModal, {
				nfts: (raffleInfo?.allAssociatedAssets ?? [])
					.filter(({ cw721Coin }) => cw721Coin)
					.map(({ cw721Coin }) => cw721Coin),
				title: t('common:all-nfts'),
			} as ViewNFTsModalProps)
		)

		if (result) {
			setRafflePreview(oldPrev => ({ ...oldPrev, cw721Coin: result.nft }))
		}
	}

	const isMyRaffle = raffleInfo?.owner === myAddress

	const liked = Boolean(
		(favoriteRaffles ?? []).find(favoriteRaffle =>
			favoriteRaffle.raffles.some(fRaffle => fRaffle.raffleId === Number(raffleId))
		)
	)

	const toggleLike = () => {
		toggleFavoriteRaffle(raffleId as string, liked)
	}

	const purchaseTicket = async () => {
		if (!raffle || !raffleInfo) {
			return
		}

		const [, result] = await asyncAction<BuyTicketModalResult>(
			NiceModal.show(BuyTicketModal)
		)

		if (result) {
			await NiceModal.show(BuyRaffleReviewModal, {
				raffle,
				ticketNumber: +result.ticketNumber,
			})

			const { cw20Coin, coin } = raffleInfo.raffleTicketPrice ?? {}

			await NiceModal.show(TxBroadcastingModal, {
				transactionAction: RafflesContract.purchaseRaffleTickets(
					raffle?.raffleId,
					+result.ticketNumber,
					coin.rawAmount,
					cw20Coin
				),
				closeOnFinish: true,
			})

			await refetch()
		}
	}

	const drawTicket = async () => {
		if (!raffle) {
			return
		}

		await NiceModal.show(TxBroadcastingModal, {
			transactionAction: RafflesContract.drawRaffle(raffle?.raffleId),
			closeOnFinish: true,
		})

		refetch()
	}

	const provideRandomness = async () => {
		if (!raffle) {
			return
		}

		const randomness = await DrandService.getRandomness()

		await NiceModal.show(TxBroadcastingModal, {
			transactionAction: RafflesContract.provideRandomness(
				raffle?.raffleId,
				randomness
			),
			closeOnFinish: true,
		})
	}

	const ticketsSold = (raffle?.participants ?? []).reduce(
		(a, b) => a + b.ticketNumber,
		0
	)

	const ticketsRemaining =
		(raffleOptions?.maxParticipantNumber ?? 0) - ticketsSold

	const ticketPrice = Number(
		raffleInfo?.raffleTicketPrice?.coin?.amount ??
			raffleInfo?.raffleTicketPrice?.cw20Coin?.amount ??
			0
	)

	const ticketCurrency =
		raffleInfo?.raffleTicketPrice?.coin?.currency ??
		raffleInfo?.raffleTicketPrice?.cw20Coin?.currency ??
		''

	const myWinningOdds =
		(((raffle?.participants ?? []).find(p => p.user === myAddress)
			?.ticketNumber ?? 0) /
			+ticketsSold) *
		100

	const ownerName =
		ownerInfo?.extension?.publicName ?? ownerInfo?.extension?.name

	const raffleEndDate = moment(raffleInfo?.raffleOptions?.raffleStartDate).add(
		raffleInfo?.raffleOptions?.raffleDuration ?? 0,
		'seconds'
	)

	return (
		<Page title={t('title')}>
			<LayoutContainer>
				{!isLoading ? (
					<>
						<RaffleHeaderActionsRow raffle={raffle} />
						<Row>
							{![RAFFLE_STATE.Started, RAFFLE_STATE.Created].includes(
								raffleInfo?.state as RAFFLE_STATE
							) && (
								<BlueWarning className='h-[49px] w-full'>
									{t('raffle-listings:item-not-available')}
								</BlueWarning>
							)}
						</Row>

						<div className='flex flex-col gap-0 md:flex-row md:gap-8'>
							<div className='flex-1 md:w-[491px] md:flex-none'>
								<ImageRow
									nft={rafflePreview?.cw721Coin}
									imageUrl={rafflePreview?.cw721Coin?.imageUrl ?? []}
									onLike={toggleLike}
									liked={liked}
								/>

								<Row>
									<Button fullWidth variant='dark' onClick={handleViewAllNFTs}>
										<div className='flex items-center'>
											<NFTPreviewImages
												nfts={(raffleInfo?.allAssociatedAssets ?? [])
													.filter(asset => asset.cw721Coin)
													.map(({ cw721Coin }) => cw721Coin as NFT)}
											/>
											<div>{t('raffle-listings:view-all-nfts')}</div>
										</div>
									</Button>
								</Row>
							</div>
							<div className='flex-1'>
								<Row>
									<DescriptionRow
										isPrivate={false}
										name={rafflePreview?.cw721Coin?.name}
										collectionName={rafflePreview?.cw721Coin?.collectionName ?? ''}
										verified={(verifiedCollections ?? []).some(
											({ collectionAddress }) =>
												rafflePreview?.cw721Coin?.collectionAddress === collectionAddress
										)}
									/>
								</Row>
								{Boolean(rafflePreview?.cw721Coin?.attributes?.length) && (
									<Row>
										<div className='flex flex-wrap gap-[4.3px]'>
											{(rafflePreview?.cw721Coin?.attributes ?? []).map(attribute => (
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
												<div className='ml-1 flex-1'>
													{`''${raffleOptions?.comment ?? ''}''`}
												</div>
											</div>
										</DescriptionCardItem>
										<DescriptionCardItem>
											<WalletIcon width='20px' height='20px' color='#fff' />
											<div className='ml-[9px] flex-1'>{raffleInfo?.owner ?? ''}</div>
										</DescriptionCardItem>
										<DescriptionCardItem>
											<CalendarIcon width='20px' height='20px' color='#fff' />
											<div className='ml-[9px] flex-1'>
												{t(`raffle-listings:listed`, {
													listed: moment(
														raffleInfo?.raffleOptions?.raffleStartDate ?? ''
													).fromNow(),
												})}
											</div>
										</DescriptionCardItem>
									</DescriptionCard>
								</Row>

								<Row>
									<AttributesCard>
										<AttributeCard>
											<AttributeName>
												{t('raffle-listings:raffle-start-date')}
											</AttributeName>
											<AttributeValue>
												{moment(raffleInfo?.raffleOptions?.raffleStartDate ?? '').format(
													'L LT'
												)}
											</AttributeValue>
											<AttributeDescription>
												{moment(raffleInfo?.raffleOptions?.raffleStartDate ?? '').fromNow()}
											</AttributeDescription>
										</AttributeCard>
										<AttributeCard>
											<AttributeName>{t(`raffle-listings:raffle-end-date`)}</AttributeName>
											<AttributeValue> {raffleEndDate.format('L LT')}</AttributeValue>

											<AttributeDescription>
												{raffleEndDate.fromNow()}
											</AttributeDescription>
										</AttributeCard>
										<AttributeCard>
											<AttributeName>
												{t('raffle-listings:raffle-ticket-cost')}
											</AttributeName>
											<AttributeValue>
												{ticketPrice} {ticketCurrency}
												<div className='ml-2'>
													<LunaIcon />
												</div>
											</AttributeValue>
										</AttributeCard>
										<AttributeCard>
											<AttributeName>
												{t('raffle-listings:raffle-tickets-remaining')}
											</AttributeName>
											<AttributeValue>
												{ticketsRemaining}
												{raffleOptions?.maxParticipantNumber
													? ` / ${raffleOptions?.maxParticipantNumber}`
													: ''}
											</AttributeValue>
										</AttributeCard>
										<AttributeCard>
											<AttributeName>{t('raffle-listings:total-volume')}</AttributeName>
											<AttributeValue>
												{`${Number(ticketPrice * ticketsSold).toFixed(
													2
												)} ${ticketCurrency}`}
											</AttributeValue>
										</AttributeCard>
										<AttributeCard>
											<AttributeName>{t('raffle-listings:winning-odds')}</AttributeName>
											<AttributeValue>
												{`${(isNaN(myWinningOdds) ? 0 : myWinningOdds).toFixed(2)} %`}
											</AttributeValue>
										</AttributeCard>
									</AttributesCard>
								</Row>

								{!isMyRaffle &&
									raffle &&
									(raffle?.participants ?? [])
										.map(p => p.ticketNumber)
										.reduce((a, b) => a + b, 0) <
										(raffleOptions?.maxParticipantNumber ?? Number.POSITIVE_INFINITY) &&
									[RAFFLE_STATE.Started].includes(raffleInfo?.state as RAFFLE_STATE) && (
										<Row>
											<Button
												size='extraLarge'
												onClick={purchaseTicket}
												fullWidth
												variant='gradient'
											>
												<div>{t('raffle-listings:buy-raffle-ticket')}</div>
											</Button>
										</Row>
									)}

								{raffle &&
									[RAFFLE_STATE.Finished].includes(raffleInfo?.state as RAFFLE_STATE) &&
									!raffleInfo?.winner && (
										<Row>
											<Button
												size='extraLarge'
												onClick={drawTicket}
												fullWidth
												variant='gradient'
											>
												<div>{t('raffle-listings:draw-raffle-ticket')}</div>
											</Button>
										</Row>
									)}

								{raffle &&
									randomnessProvider &&
									[RAFFLE_STATE.Closed].includes(raffleInfo?.state as RAFFLE_STATE) && (
										<Row>
											<Button
												size='extraLarge'
												onClick={provideRandomness}
												fullWidth
												variant='gradient'
											>
												<div>{t('raffle-listings:provide-randomness')}</div>
											</Button>
										</Row>
									)}
							</div>
						</div>

						<Row>
							<div className='flex flex-1 flex-col'>
								<div className='py-2'>
									<ParticipantsTitle>
										{t('raffle-listings:participants.title')}
									</ParticipantsTitle>
								</div>
								<RaffleParticipantsTable raffle={raffle} />
							</div>
						</Row>
						<RaffleListingsYouMightLike
							search={
								rafflePreview?.cw721Coin?.collectionName ??
								sample(verifiedCollections ?? [])?.collectionName ??
								''
							}
							raffleId={raffle?.raffleId}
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
