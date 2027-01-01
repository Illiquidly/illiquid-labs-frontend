import { useQuery } from '@tanstack/react-query'
import { LATEST_BLOCK } from 'constants/useQueryKeys'
import terraUtils, { getNetworkName } from 'utils/blockchain/terraUtils'

const BLOCK_HEIGHT_REFETCH_MS = 60 * 1000

/** Loads the latest chain block height and refreshes it every minute. */
export default function useLatestBlockHeight() {
	const networkName = getNetworkName()

	return useQuery(
		[LATEST_BLOCK, networkName],
		async () => terraUtils.getLatestBlockHeight(),
		{
			retry: true,
			refetchInterval: BLOCK_HEIGHT_REFETCH_MS,
		}
	)
}
