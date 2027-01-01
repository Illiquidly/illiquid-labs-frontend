import { MultiSelectAccordionInputOption } from 'components/ui/multi-select-accordion-input/MultiSelectAccordionInput'
import { TRADE_LISTINGS_TYPE } from 'constants/listings'
import { TRADES } from 'constants/useQueryKeys'
import useAddress from 'hooks/useAddress'
import useFavoriteTrades from 'hooks/query/useFavoriteTrades'
import usePaginatedListings from 'hooks/query/usePaginatedListings'
import { TradesService } from 'services/api/tradesService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

const LISTINGS_PAGE_SIZE = 28

export type TradeListingsQueryFilters = {
	listingsType: TRADE_LISTINGS_TYPE
	statuses: MultiSelectAccordionInputOption[]
	lookingForCollections: MultiSelectAccordionInputOption[]
	collections: MultiSelectAccordionInputOption[]
	myFavoritesChecked: boolean
	counteredByMeChecked: boolean
	lookingForLiquidAssetsChecked: boolean
	debouncedSearch: string
}

/** Fetches and accumulates trade listing pages for the current filters. */
export default function useTradeListingsQuery(
	filters: TradeListingsQueryFilters,
) {
	const networkName = getNetworkName()
	const myAddress = useAddress()
	const { data: favoriteTrades } = useFavoriteTrades()
	const isMyListings = filters.listingsType === TRADE_LISTINGS_TYPE.MY_LISTINGS

	const listings = usePaginatedListings({
		queryKey: [
			TRADES,
			networkName,
			filters.listingsType,
			filters.statuses,
			filters.lookingForCollections,
			filters.collections,
			filters.myFavoritesChecked,
			filters.counteredByMeChecked,
			filters.lookingForLiquidAssetsChecked,
			filters.debouncedSearch,
			myAddress,
		],
		enabled: Boolean(favoriteTrades),
		resetDeps: [
			filters.listingsType,
			filters.statuses,
			filters.lookingForCollections,
			filters.collections,
			filters.myFavoritesChecked,
			filters.counteredByMeChecked,
			filters.lookingForLiquidAssetsChecked,
			filters.debouncedSearch,
			myAddress,
		],
		queryFn: page =>
			TradesService.getAllTrades(
				networkName,
				{
					owners: isMyListings ? [myAddress] : undefined,
					states: filters.statuses.flatMap(({ value }) => JSON.parse(value)),
					collections: filters.collections.map(({ value }) => value),
					lookingFor: filters.lookingForCollections.map(({ value }) => value),
					counteredBy: filters.counteredByMeChecked ? [myAddress] : undefined,
					hasLiquidAsset: filters.lookingForLiquidAssetsChecked,
					search: filters.debouncedSearch,
					myAddress,
					favoritesOf: filters.myFavoritesChecked ? myAddress : undefined,
				},
				{
					page,
					limit: LISTINGS_PAGE_SIZE,
				},
			),
	})

	return {
		...listings,
		favoriteTrades,
		verifiedNetworkName: networkName,
	}
}
