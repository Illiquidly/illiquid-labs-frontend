import { isNil } from 'lodash'
import { COUNTER_TRADES } from 'constants/useQueryKeys'
import usePaginatedListings from 'hooks/query/usePaginatedListings'
import { CounterTrade, CounterTradesService } from 'services/api/counterTradesService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

const COUNTER_TRADES_PAGE_SIZE = 20

/** Accumulates counter-trade pages for a listing. */
export default function useCounterTradesQuery(tradeId?: string | number) {
	const networkName = getNetworkName()

	return usePaginatedListings<CounterTrade>({
		queryKey: [COUNTER_TRADES, networkName, tradeId],
		enabled: !isNil(tradeId),
		resetDeps: [networkName, tradeId],
		queryFn: page =>
			CounterTradesService.getAllCounterTrades(
				networkName,
				{
					tradeIds: [`${tradeId}`],
				},
				{
					limit: COUNTER_TRADES_PAGE_SIZE,
					page,
				}
			),
	})
}
