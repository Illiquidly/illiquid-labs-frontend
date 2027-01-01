import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

import { useNetworkName } from 'modules/wallet/useWallet'
import { verifiedCollectionsQueryOptions } from './verifiedCollectionsQueryOptions'

/** Verified collections of the active network, as filter options and a lookup by address. */
export function useVerifiedCollections() {
	const networkName = useNetworkName()
	const { data: collections = [] } = useQuery(
		verifiedCollectionsQueryOptions(networkName),
	)

	return useMemo(() => {
		const addresses = new Set(
			collections.map(({ collectionAddress }) => collectionAddress),
		)

		return {
			collectionOptions: collections.map(
				({ collectionName, collectionAddress }) => ({
					label: collectionName,
					value: collectionAddress,
				}),
			),
			isVerified: (collectionAddress?: string) =>
				Boolean(collectionAddress && addresses.has(collectionAddress)),
		}
	}, [collections])
}
