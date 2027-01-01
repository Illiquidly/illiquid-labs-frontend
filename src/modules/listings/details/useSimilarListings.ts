import { QueryKey, useQuery } from '@tanstack/react-query'

import { useAddress } from 'modules/wallet/useAddress'
import { useNetworkName } from 'modules/wallet/useWallet'
import { APIGetAllResponse, NetworkName } from 'types/common'

export interface SimilarListingsRequest {
	networkName: NetworkName
	/** The viewer, whose own listings are left out. */
	myAddress: string
	search: string
}

export type SimilarListingsQuery<T> = (request: SimilarListingsRequest) => {
	queryKey: QueryKey
	queryFn: () => Promise<APIGetAllResponse<T>>
}

/** Listings of one kind that match `search`, e.g. a collection name. */
export const useSimilarListings = <T>(
	search: string,
	getQuery: SimilarListingsQuery<T>,
) => {
	const networkName = useNetworkName()
	const myAddress = useAddress()
	const { data, isLoading } = useQuery(
		getQuery({ networkName, myAddress, search }),
	)

	return { listings: data?.data ?? [], isLoading }
}
