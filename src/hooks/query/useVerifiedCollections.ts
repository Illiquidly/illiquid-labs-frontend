import { useQuery } from '@tanstack/react-query'
import { VERIFIED_COLLECTIONS } from 'constants/useQueryKeys'
import { SupportedCollectionsService } from 'services/api'
import { getNetworkName } from 'utils/blockchain/terraUtils'

/** Loads verified collections for the active network. */
export default function useVerifiedCollections() {
	const networkName = getNetworkName()

	return useQuery(
		[VERIFIED_COLLECTIONS, networkName],
		async () => SupportedCollectionsService.getSupportedCollections(networkName),
		{
			retry: true,
		}
	)
}
