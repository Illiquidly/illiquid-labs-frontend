import { paginatedQueryOptions } from 'hooks/query/paginatedQueryOptions'
import { LISTINGS_PAGE_SIZE } from 'modules/listings/constants'
import {
	getSelectedStates,
	getSelectedValues,
	getStatusOptions,
} from 'modules/listings/filters'
import { ListingsParams, ListingsSelection } from 'modules/listings/types'
import { RafflesService } from 'modules/raffles/api/rafflesService'
import { raffleKeys } from 'modules/raffles/raffleKeys'
import { RAFFLE_STATES_BY_STATUS } from 'modules/raffles/raffleListingStates'

export const RAFFLE_LISTINGS_TYPE = {
	ALL_LISTINGS: '0',
	MY_LISTINGS: '1',
	PAST_LISTINGS: '2',
} as const

type RAFFLE_LISTINGS_TYPE =
	(typeof RAFFLE_LISTINGS_TYPE)[keyof typeof RAFFLE_LISTINGS_TYPE]

type RaffleFlag = 'isFavorite' | 'hasMyTickets' | 'isWonByMe'

/** What the page shows before the visitor changes anything. */
export const DEFAULT_RAFFLE_LISTINGS: ListingsSelection<
	RAFFLE_LISTINGS_TYPE,
	RaffleFlag
> = {
	listingsType: RAFFLE_LISTINGS_TYPE.ALL_LISTINGS,
	filters: {
		statuses: getStatusOptions(RAFFLE_STATES_BY_STATUS, ['Started']),
		collections: [],
		lookingForCollections: [],
		flags: { isFavorite: false, hasMyTickets: false, isWonByMe: false },
	},
	search: '',
}

/** Raffle listings for the given tab and filters. Shared by the page and its server prefetch. */
export const raffleListingsQueryOptions = (
	params: ListingsParams<RAFFLE_LISTINGS_TYPE, RaffleFlag>,
) => {
	const { networkName, myAddress, listingsType, filters, search } = params
	const { statuses, collections, flags } = filters
	const isMyListings = listingsType === RAFFLE_LISTINGS_TYPE.MY_LISTINGS
	const isPastListings = listingsType === RAFFLE_LISTINGS_TYPE.PAST_LISTINGS

	return paginatedQueryOptions({
		queryKey: raffleKeys.listings(params),
		queryFn: page =>
			RafflesService.getAllRaffles(
				networkName,
				{
					search,
					myAddress,
					owners: isMyListings ? [myAddress] : undefined,
					states: getSelectedStates(RAFFLE_STATES_BY_STATUS, statuses),
					collections: getSelectedValues(collections),
					participatedBy: flags.hasMyTickets ? [myAddress] : undefined,
					favoritesOf: flags.isFavorite ? myAddress : undefined,
					wonByMe: flags.isWonByMe,
				},
				{ page, limit: LISTINGS_PAGE_SIZE },
				// Past raffles start with the latest to end, open ones with the next to end.
				isPastListings ? 'DESC' : 'ASC',
			),
	})
}
