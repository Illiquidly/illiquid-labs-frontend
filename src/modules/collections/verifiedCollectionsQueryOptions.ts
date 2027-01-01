import { queryOptions } from '@tanstack/react-query'

import { NetworkName } from 'types/common'
import { collectionKeys } from './collectionKeys'
import { SupportedCollectionsService } from './supportedCollectionsService'

const ONE_HOUR_MS = 60 * 60 * 1000

/** Collections the team has verified. Shared by `useVerifiedCollections` and server prefetching. */
export const verifiedCollectionsQueryOptions = (networkName: NetworkName) =>
	queryOptions({
		queryKey: collectionKeys.verified(networkName),
		queryFn: () =>
			SupportedCollectionsService.getSupportedCollections(networkName),
		staleTime: ONE_HOUR_MS,
	})
