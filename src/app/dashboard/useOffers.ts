import { keepPreviousData, QueryKey, useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import { getSelectedStates, getSelectedValues } from 'modules/listings/filters'
import { NO_WALLET } from 'modules/wallet/constants'
import { useAddress } from 'modules/wallet/useAddress'
import { useNetworkName, useWallet } from 'modules/wallet/useWallet'
import { WalletStatus } from 'modules/wallet/walletStatus'
import { APIGetAllResponse, APIPagination, NetworkName } from 'types/common'
import { FilterOption } from 'types/options'
import { ACTIVITY_TYPE, OFFERS_PAGE_SIZE } from './constants'

/** Everything a page of listings with offers depends on, besides who made the offers. */
export interface OffersRequest {
	networkName: NetworkName
	myAddress: string
	states: string[]
	collections: string[]
	pagination: APIPagination
}

/** Where the listings of one kind come from. */
export interface OffersSource<Listing> {
	getQuery: (
		activityType: ACTIVITY_TYPE,
		request: OffersRequest,
	) => {
		queryKey: QueryKey
		queryFn: () => Promise<APIGetAllResponse<Listing>>
	}
	statesByStatus: Record<string, string[]>
}

export interface SelectedFilters {
	statuses: FilterOption[]
	collections: FilterOption[]
}

const NO_FILTERS: SelectedFilters = { statuses: [], collections: [] }

/** One page of the listings with offers, and the filters and page that select it. */
export const useOffers = <Listing>(
	activityType: ACTIVITY_TYPE,
	{ getQuery, statesByStatus }: OffersSource<Listing>,
) => {
	const networkName = useNetworkName()
	const myAddress = useAddress()
	const { status } = useWallet()
	const [page, setPage] = useState(1)
	const [filters, setFilters] = useState(NO_FILTERS)

	const request = {
		networkName,
		myAddress,
		states: getSelectedStates(statesByStatus, filters.statuses),
		collections: getSelectedValues(filters.collections),
		pagination: { page, limit: OFFERS_PAGE_SIZE },
	}

	const { data, isLoading } = useQuery({
		...getQuery(activityType, request),
		enabled: myAddress !== NO_WALLET,
		// Keeps the filters on screen while the next page loads.
		placeholderData: keepPreviousData,
	})

	const changeFilters = (changedFilters: Partial<SelectedFilters>) => {
		setFilters({ ...filters, ...changedFilters })
		setPage(1)
	}

	const hasFilters =
		filters.statuses.length > 0 || filters.collections.length > 0
	const isPending = isLoading || status === WalletStatus.INITIALIZING

	return {
		listings: data?.data,
		pageCount: data?.pageCount,
		page,
		setPage,
		filters,
		changeFilters,
		isPending,
		/** The user has no offers at all, as opposed to none that match the filters. */
		hasNoOffers: !isPending && !data?.total && !hasFilters,
	}
}

export type Offers<Listing> = ReturnType<typeof useOffers<Listing>>
