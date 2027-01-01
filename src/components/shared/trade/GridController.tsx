import React from 'react'
import { SupportedCollectionGetResponse } from 'services/api/supportedCollectionsService'
import { Trade } from 'services/api/tradesService'
import { NFT } from 'services/api/walletNFTsService'
import * as ROUTES from 'constants/routes'
import { FavoriteTradeResponse } from 'services/api/favoriteTradesService'
import useFavoriteTradeMutations from 'hooks/query/useFavoriteTradeMutations'
import { GRID_TYPE, ListingGrid } from '../listing-grid'
import { ListingCard } from './listing-card'

export { GRID_TYPE }

interface GridControllerProps {
	trades: Trade[]
	gridType?: GRID_TYPE
	verifiedCollections?: SupportedCollectionGetResponse[]
	isLoading?: boolean
	favoriteTrades?: FavoriteTradeResponse[]
}

function GridController({
	trades,
	gridType = GRID_TYPE.SMALL,
	verifiedCollections = [],
	isLoading = false,
	favoriteTrades = [],
}: GridControllerProps) {
	const { toggleFavoriteTrade } = useFavoriteTradeMutations()

	return (
		<ListingGrid gridType={gridType} isLoading={isLoading}>
			{trades.map(
				({
					id,
					tradeId,
					tradeInfo: { additionalInfo, associatedAssets, whitelistedUsers, state },
				}) => {
					const liked = Boolean(
						(favoriteTrades ?? []).find(favoriteTrade =>
							favoriteTrade.trades.some(trade => trade.id === id),
						),
					)

					const toggleLike = () => {
						toggleFavoriteTrade(tradeId, liked)
					}

					return (
						<div key={tradeId}>
							<ListingCard
								onLike={toggleLike}
								unavailableText={'We’re sorry, but this listing is no longer available'}
								description={additionalInfo?.tradePreview?.cw721Coin?.description ?? ''}
								attributes={additionalInfo?.tradePreview?.cw721Coin?.attributes ?? []}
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
								liked={liked}
								verified={verifiedCollections.some(
									({ collectionAddress }) =>
										additionalInfo?.tradePreview?.cw721Coin?.collectionAddress ===
										collectionAddress,
								)}
								isPrivate={(whitelistedUsers || []).length > 0}
								collectionName={
									additionalInfo?.tradePreview?.cw721Coin?.collectionName || ''
								}
								hasLookingFor={gridType !== GRID_TYPE.BIG}
								state={state}
							/>
						</div>
					)
				},
			)}
		</ListingGrid>
	)
}

export default GridController
