import { paginatedQueryOptions } from 'hooks/query/paginatedQueryOptions'
import { usePaginatedQuery } from 'hooks/query/usePaginatedQuery'
import { CounterTradesService } from 'modules/trades/api/counterTradesService'
import { tradeKeys } from 'modules/trades/tradeKeys'
import { useNetworkName } from 'modules/wallet/useWallet'

const PAGE_SIZE = 20

/** Offers made on a trade, page by page. */
export const useCounterOffers = (tradeId: number) => {
	const networkName = useNetworkName()

	return usePaginatedQuery(
		paginatedQueryOptions({
			queryKey: tradeKeys.offers(networkName, tradeId),
			queryFn: page =>
				CounterTradesService.getAllCounterTrades(
					networkName,
					{ tradeIds: [`${tradeId}`] },
					{ limit: PAGE_SIZE, page },
				),
		}),
	)
}
