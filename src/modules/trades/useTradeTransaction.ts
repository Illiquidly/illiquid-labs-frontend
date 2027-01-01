import { useQueryClient } from '@tanstack/react-query'

import { useTransaction } from 'modules/transactions/useTransaction'
import { useNetworkName } from 'modules/wallet/useWallet'
import { CounterTradesService } from './api/counterTradesService'
import { tradeKeys } from './tradeKeys'
import { tradeQueryOptions } from './tradeQueryOptions'

interface Target {
	tradeId: string | number
	/** Set when the transaction is about one of the offers on the trade. */
	counterId?: string | number
}

/** Transactions that create or change a trade, or an offer on it. */
export const useTradeTransaction = () => {
	const queryClient = useQueryClient()
	const networkName = useNetworkName()

	return useTransaction<Target>({
		sync: ({ tradeId, counterId }) => [
			queryClient.fetchQuery({
				...tradeQueryOptions(networkName, `${tradeId}`),
				retry: false,
			}),
			...(counterId === undefined
				? []
				: [CounterTradesService.getCounterTrade(networkName, tradeId, counterId)]),
		],
		invalidates: ({ tradeId }) => [
			tradeKeys.lists(),
			tradeKeys.offers(networkName, tradeId),
		],
	})
}
