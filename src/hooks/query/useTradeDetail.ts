import { useQuery } from '@tanstack/react-query'
import { TRADE } from 'constants/useQueryKeys'
import { TradesService } from 'services/api/tradesService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

type UseTradeDetailOptions = {
	refetchInterval?: number
}

/** Loads a single trade listing by id. */
export default function useTradeDetail(
	tradeId?: string | string[],
	options: UseTradeDetailOptions = {},
) {
	const networkName = getNetworkName()

	return useQuery({
		queryKey: [TRADE, tradeId, networkName],
		queryFn: async () => TradesService.getTrade(networkName, tradeId as string),
		retry: true,
		...options,
	})
}
