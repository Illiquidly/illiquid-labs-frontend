import { useQueryClient } from '@tanstack/react-query'

import { useTransaction } from 'modules/transactions/useTransaction'
import { useNetworkName } from 'modules/wallet/useWallet'
import { raffleKeys } from './raffleKeys'
import { raffleQueryOptions } from './raffleQueryOptions'

interface Target {
	raffleId: string | number
}

/** Transactions that create or change a raffle, including buying its tickets. */
export const useRaffleTransaction = () => {
	const queryClient = useQueryClient()
	const networkName = useNetworkName()

	return useTransaction<Target>({
		sync: ({ raffleId }) => [
			queryClient.fetchQuery({
				...raffleQueryOptions(networkName, `${raffleId}`),
				retry: false,
			}),
		],
		invalidates: () => [raffleKeys.lists()],
	})
}
