import { OPEN_FOR_OFFERS_STATES } from 'app/trade-listing-details/constants'
import { SIMILAR_LISTINGS_PAGINATION } from 'modules/listings/constants'
import { SimilarListingsRequest } from 'modules/listings/details/useSimilarListings'
import { TradesService } from 'modules/trades/api/tradesService'
import { tradeKeys } from 'modules/trades/tradeKeys'

/** Trades of other owners that are open for offers, without the one being viewed. */
export const getSimilarTradesQuery = (
	tradeId: number,
	{ networkName, myAddress, search }: SimilarListingsRequest,
) => ({
	queryKey: tradeKeys.similar({ networkName, search, myAddress, tradeId }),
	queryFn: () =>
		TradesService.getAllTrades(
			networkName,
			{
				myAddress,
				search,
				states: OPEN_FOR_OFFERS_STATES,
				excludeMyTrades: true,
				excludeTrades: [tradeId],
			},
			SIMILAR_LISTINGS_PAGINATION,
		),
})
