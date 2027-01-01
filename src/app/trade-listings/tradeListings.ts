import { paginatedQueryOptions } from 'hooks/query/paginatedQueryOptions'
import { LISTINGS_PAGE_SIZE } from 'modules/listings/constants'
import {
	getSelectedStates,
	getSelectedValues,
	getStatusOptions,
} from 'modules/listings/filters'
import { ListingsParams, ListingsSelection } from 'modules/listings/types'
import { TradesService } from 'modules/trades/api/tradesService'
import { tradeKeys } from 'modules/trades/tradeKeys'
import { TRADE_STATES_BY_STATUS } from 'modules/trades/tradeListingStates'

export const TRADE_LISTINGS_TYPE = {
	ALL_LISTINGS: '0',
	MY_LISTINGS: '1',
} as const

type TRADE_LISTINGS_TYPE =
	(typeof TRADE_LISTINGS_TYPE)[keyof typeof TRADE_LISTINGS_TYPE]

type TradeFlag = 'isFavorite' | 'isCounteredByMe' | 'isLookingForLiquidAssets'

/** What the page shows before the visitor changes anything. */
export const DEFAULT_TRADE_LISTINGS: ListingsSelection<
	TRADE_LISTINGS_TYPE,
	TradeFlag
> = {
	listingsType: TRADE_LISTINGS_TYPE.ALL_LISTINGS,
	filters: {
		statuses: getStatusOptions(TRADE_STATES_BY_STATUS, ['Active']),
		collections: [],
		lookingForCollections: [],
		flags: {
			isFavorite: false,
			isCounteredByMe: false,
			isLookingForLiquidAssets: false,
		},
	},
	search: '',
}

/** Trade listings for the given tab and filters. Shared by the page and its server prefetch. */
export const tradeListingsQueryOptions = (
	params: ListingsParams<TRADE_LISTINGS_TYPE, TradeFlag>,
) => {
	const { networkName, myAddress, listingsType, filters, search } = params
	const { statuses, collections, lookingForCollections, flags } = filters
	const isMyListings = listingsType === TRADE_LISTINGS_TYPE.MY_LISTINGS

	return paginatedQueryOptions({
		queryKey: tradeKeys.listings(params),
		queryFn: page =>
			TradesService.getAllTrades(
				networkName,
				{
					owners: isMyListings ? [myAddress] : undefined,
					states: getSelectedStates(TRADE_STATES_BY_STATUS, statuses),
					collections: getSelectedValues(collections),
					lookingFor: getSelectedValues(lookingForCollections),
					counteredBy: flags.isCounteredByMe ? [myAddress] : undefined,
					hasLiquidAsset: flags.isLookingForLiquidAssets,
					search,
					myAddress,
					favoritesOf: flags.isFavorite ? myAddress : undefined,
				},
				{ page, limit: LISTINGS_PAGE_SIZE },
			),
	})
}
