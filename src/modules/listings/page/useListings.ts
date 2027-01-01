import { useState } from 'react'

import { PaginatedQueryOptions } from 'hooks/query/paginatedQueryOptions'
import { usePaginatedQuery } from 'hooks/query/usePaginatedQuery'
import { useDebouncedValue } from 'hooks/react/useDebouncedValue'
import { ListingsParams, ListingsSelection } from 'modules/listings/types'
import { NO_WALLET } from 'modules/wallet/constants'
import { useAddress } from 'modules/wallet/useAddress'
import { useNetworkName } from 'modules/wallet/useWallet'
import { ListingsTab } from './types'

const SEARCH_DEBOUNCE_MS = 800

interface Options<Listing, ListingsType extends string, Flag extends string> {
	tabs: ListingsTab<ListingsType>[]
	defaultSelection: ListingsSelection<ListingsType, Flag>
	getQueryOptions: (
		params: ListingsParams<ListingsType, Flag>,
	) => PaginatedQueryOptions<Listing>
}

/** Listings for the tab, search and filters the visitor picked. */
export const useListings = <
	Listing extends { id: number },
	ListingsType extends string,
	Flag extends string,
>({
	tabs,
	defaultSelection,
	getQueryOptions,
}: Options<Listing, ListingsType, Flag>) => {
	const networkName = useNetworkName()
	const myAddress = useAddress()
	const [listingsType, setListingsType] = useState(defaultSelection.listingsType)
	const [filters, setFilters] = useState(defaultSelection.filters)
	const [search, setSearch] = useState(defaultSelection.search)
	const debouncedSearch = useDebouncedValue(search, SEARCH_DEBOUNCE_MS)

	const queryParams = {
		networkName,
		listingsType,
		filters,
		search: debouncedSearch,
	}
	// What visitors without a wallet see, which is also what the server renders. It stays on
	// screen after a wallet connects, until the listings for that wallet have loaded.
	const { queryKey: publicQueryKey } = getQueryOptions({
		...queryParams,
		myAddress: NO_WALLET,
	})

	const listings = usePaginatedQuery(
		getQueryOptions({ ...queryParams, myAddress }),
		publicQueryKey,
	)

	const changeListingsType = (newType: ListingsType) => {
		const tab = tabs.find(({ value }) => value === newType)

		setListingsType(newType)
		setFilters({ ...filters, statuses: tab?.statuses ?? filters.statuses })
	}

	return {
		listings,
		listingsType,
		changeListingsType,
		filters,
		setFilters,
		search,
		setSearch,
	}
}
