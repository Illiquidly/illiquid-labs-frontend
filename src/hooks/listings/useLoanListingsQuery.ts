import { MultiSelectAccordionInputOption } from 'components/ui/multi-select-accordion-input/MultiSelectAccordionInput'
import { LOAN_LISTINGS_TYPE } from 'constants/listings'
import { LOANS } from 'constants/useQueryKeys'
import useAddress from 'hooks/useAddress'
import useFavoriteLoans from 'hooks/query/useFavoriteLoans'
import usePaginatedListings from 'hooks/query/usePaginatedListings'
import { LoansService } from 'services/api/loansService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

const LISTINGS_PAGE_SIZE = 28

export type LoanListingsQueryFilters = {
	listingsType: LOAN_LISTINGS_TYPE
	statuses: MultiSelectAccordionInputOption[]
	collections: MultiSelectAccordionInputOption[]
	myFavoritesChecked: boolean
	counteredByMeChecked: boolean
	debouncedSearch: string
}

/** Fetches and accumulates loan listing pages for the current filters. */
export default function useLoanListingsQuery(
	filters: LoanListingsQueryFilters,
) {
	const networkName = getNetworkName()
	const myAddress = useAddress()
	const { data: favoriteLoans } = useFavoriteLoans()
	const isMyListings = filters.listingsType === LOAN_LISTINGS_TYPE.MY_LISTINGS
	const isFundedByMe = filters.listingsType === LOAN_LISTINGS_TYPE.FUNDED_BY_ME

	const listings = usePaginatedListings({
		queryKey: [
			LOANS,
			networkName,
			filters.listingsType,
			filters.statuses,
			filters.collections,
			filters.myFavoritesChecked,
			filters.counteredByMeChecked,
			filters.debouncedSearch,
			myAddress,
		],
		enabled: Boolean(favoriteLoans),
		resetDeps: [
			networkName,
			filters.listingsType,
			filters.statuses,
			filters.collections,
			filters.myFavoritesChecked,
			filters.counteredByMeChecked,
			filters.debouncedSearch,
			myAddress,
		],
		queryFn: page =>
			LoansService.getAllLoans(
				networkName,
				{
					search: filters.debouncedSearch,
					myAddress,
					borrowers: isMyListings ? [myAddress] : undefined,
					states: filters.statuses.flatMap(({ value }) => JSON.parse(value)),
					collections: filters.collections.map(({ value }) => value),
					favoritesOf: filters.myFavoritesChecked ? myAddress : undefined,
					fundedByMe: isFundedByMe,
					offeredBy: filters.counteredByMeChecked ? [myAddress] : undefined,
				},
				{
					page,
					limit: LISTINGS_PAGE_SIZE,
				},
			),
	})

	return {
		...listings,
		favoriteLoans,
	}
}
