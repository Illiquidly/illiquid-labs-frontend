import { useQuery } from '@tanstack/react-query'

import { getLatestBlockHeight } from 'modules/blockchain/lcd'
import { useNetworkName } from 'modules/wallet/useWallet'
import { chainKeys } from './chainKeys'

const BLOCK_HEIGHT_REFETCH_MS = 60 * 1000

/** Latest block height of the active chain, refreshed every minute. */
export function useLatestBlockHeight() {
	const networkName = useNetworkName()

	return useQuery({
		queryKey: chainKeys.latestBlock(networkName),
		queryFn: getLatestBlockHeight,
		select: Number,
		refetchInterval: BLOCK_HEIGHT_REFETCH_MS,
	})
}
