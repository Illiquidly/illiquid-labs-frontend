import React from 'react'
import { SupportedCollectionGetResponse } from 'services/api/supportedCollectionsService'
import { NFT } from 'services/api/walletNFTsService'
import * as ROUTES from 'constants/routes'
import { Raffle } from 'services/api/rafflesService'
import { FavoriteRaffleResponse } from 'services/api/favoriteRafflesService'
import useFavoriteRaffleMutations from 'hooks/query/useFavoriteRaffleMutations'
import moment from 'moment'
import { GRID_TYPE, ListingGrid } from '../listing-grid'
import { ListingCard } from './listing-card'

export { GRID_TYPE }

interface GridControllerProps {
	raffles: Raffle[]
	gridType?: GRID_TYPE
	verifiedCollections?: SupportedCollectionGetResponse[]
	isLoading?: boolean
	favoriteRaffles?: FavoriteRaffleResponse[]
}

function GridController({
	raffles,
	gridType = GRID_TYPE.SMALL,
	verifiedCollections = [],
	isLoading,
	favoriteRaffles,
}: GridControllerProps) {
	const { toggleFavoriteRaffle } = useFavoriteRaffleMutations()

	return (
		<ListingGrid gridType={gridType} isLoading={isLoading}>
			{raffles.map(
				({
					id,
					raffleId,
					participants,
					raffleInfo: {
						raffleTicketPrice,
						raffleOptions,
						allAssociatedAssets,
						winner,
						state,
					},
				}) => {
					const liked = Boolean(
						(favoriteRaffles ?? []).find(favoriteRaffle =>
							favoriteRaffle.raffles.some(raffle => raffle.id === id)
						)
					)

					const toggleLike = () => {
						toggleFavoriteRaffle(raffleId, liked)
					}

					const ticketsSold = (participants ?? []).reduce(
						(a, b) => a + b.ticketNumber,
						0
					)

					const ticketPrice = Number(
						raffleTicketPrice?.coin?.amount ??
							raffleTicketPrice?.cw20Coin?.amount ??
							0
					)

					const ticketCurrency =
						raffleTicketPrice?.coin?.currency ??
						raffleTicketPrice?.cw20Coin?.currency ??
						''

					const totalVolume = ticketPrice * ticketsSold

					const ticketsRemaining =
						(raffleOptions?.maxParticipantNumber ?? 0) - ticketsSold

					return (
						<div key={raffleId}>
							<ListingCard
								state={state}
								winner={winner}
								onLike={toggleLike}
								description={raffleOptions?.rafflePreview?.cw721Coin?.description ?? ''}
								attributes={raffleOptions?.rafflePreview?.cw721Coin?.attributes ?? []}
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
								liked={liked}
								verified={verifiedCollections.some(
									({ collectionAddress }) =>
										raffleOptions?.rafflePreview?.cw721Coin?.collectionAddress ===
										collectionAddress
								)}
								collectionName={
									raffleOptions?.rafflePreview?.cw721Coin?.collectionName || ''
								}
								ticketPrice={ticketPrice}
								ticketCurrency={ticketCurrency}
								ticketNumber={raffleOptions.maxParticipantNumber}
								totalVolume={totalVolume}
								ticketsRemaining={ticketsRemaining}
								endsIn={moment(raffleOptions?.raffleStartDate)
									.add(raffleOptions?.raffleDuration ?? 0, 'seconds')
									.toDate()}
								isSmall={gridType === GRID_TYPE.BIG}
							/>
						</div>
					)
				}
			)}
		</ListingGrid>
	)
}

GridController.defaultProps = {
	gridType: GRID_TYPE.SMALL,
	verifiedCollections: [],
	isLoading: false,
	favoriteRaffles: [],
}

export default GridController
