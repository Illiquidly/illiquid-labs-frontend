import { MultiSelectAccordionInputOption } from 'components/ui/multi-select-accordion-input/MultiSelectAccordionInput'
import { RAFFLE_LISTINGS_TYPE } from 'constants/listings'
import { RAFFLES } from 'constants/useQueryKeys'
import useAddress from 'hooks/useAddress'
import useFavoriteRaffles from 'hooks/query/useFavoriteRaffles'
import usePaginatedListings from 'hooks/query/usePaginatedListings'
import { RafflesService } from 'services/api/rafflesService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

const LISTINGS_PAGE_SIZE = 28

export type RaffleListingsQueryFilters = {
	listingsType: RAFFLE_LISTINGS_TYPE
	statuses: MultiSelectAccordionInputOption[]
	collections: MultiSelectAccordionInputOption[]
	myFavoritesChecked: boolean
	participatedByMeChecked: boolean
	wonByMeChecked: boolean
	debouncedSearch: string
	sort: 'ASC' | 'DESC'
}

/** Fetches and accumulates raffle listing pages for the current filters. */
export default function useRaffleListingsQuery(
	filters: RaffleListingsQueryFilters
) {
	const networkName = getNetworkName()
	const myAddress = useAddress()
	const { data: favoriteRaffles } = useFavoriteRaffles()
	const isMyListings = filters.listingsType === RAFFLE_LISTINGS_TYPE.MY_LISTINGS

	const listings = usePaginatedListings({
		queryKey: [
			RAFFLES,
			networkName,
			filters.listingsType,
			filters.statuses,
			filters.collections,
			filters.myFavoritesChecked,
			filters.participatedByMeChecked,
			filters.debouncedSearch,
			filters.wonByMeChecked,
			myAddress,
			filters.sort,
		],
		enabled: Boolean(favoriteRaffles),
		resetDeps: [
			networkName,
			filters.listingsType,
			filters.statuses,
			filters.collections,
			filters.myFavoritesChecked,
			filters.participatedByMeChecked,
			filters.debouncedSearch,
			filters.wonByMeChecked,
			myAddress,
		],
		queryFn: page =>
			RafflesService.getAllRaffles(
				networkName,
				{
					search: filters.debouncedSearch,
					myAddress,
					owners: isMyListings ? [myAddress] : undefined,
					states: filters.statuses.flatMap(({ value }) => JSON.parse(value)),
					collections: filters.collections.map(({ value }) => value),
					participatedBy: filters.participatedByMeChecked
						? [myAddress]
						: undefined,
					favoritesOf: filters.myFavoritesChecked ? myAddress : undefined,
					wonByMe: filters.wonByMeChecked,
				},
				{
					page,
					limit: LISTINGS_PAGE_SIZE,
				},
				filters.sort
			),
	})

	return {
		...listings,
		favoriteRaffles,
	}
}
