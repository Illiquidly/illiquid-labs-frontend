'use client'

import { getStatusOptions } from 'modules/listings/filters'
import { ListingsPage } from 'modules/listings/page/ListingsPage'
import { RaffleCard } from 'modules/raffles/RaffleCard'
import { RAFFLE_STATES_BY_STATUS } from 'modules/raffles/raffleListingStates'
import {
	DEFAULT_RAFFLE_LISTINGS,
	RAFFLE_LISTINGS_TYPE,
	raffleListingsQueryOptions,
} from './raffleListings'

/** Each tab starts with its own statuses, e.g. only ended raffles under "Past Raffles". */
const TABS = [
	{
		value: RAFFLE_LISTINGS_TYPE.ALL_LISTINGS,
		label: 'All Raffles',
		statuses: DEFAULT_RAFFLE_LISTINGS.filters.statuses,
	},
	{
		value: RAFFLE_LISTINGS_TYPE.MY_LISTINGS,
		label: 'My Raffles',
		statuses: [],
	},
	{
		value: RAFFLE_LISTINGS_TYPE.PAST_LISTINGS,
		label: 'Past Raffles',
		statuses: getStatusOptions(RAFFLE_STATES_BY_STATUS, [
			'Closed',
			'Finished',
			'Claimed',
		]),
	},
]

const STATUS_OPTIONS = getStatusOptions(RAFFLE_STATES_BY_STATUS)

const FLAG_OPTIONS = [
	{ flag: 'isFavorite', label: 'My favorites' },
	{ flag: 'hasMyTickets', label: 'Purchased tickets' },
	{ flag: 'isWonByMe', label: 'Won by me' },
] as const

/** All raffle listings, with the connected wallet's own behind a tab. */
export const RaffleListingsView = () => (
	<ListingsPage
		tabs={TABS}
		statusOptions={STATUS_OPTIONS}
		flagOptions={FLAG_OPTIONS}
		defaultSelection={DEFAULT_RAFFLE_LISTINGS}
		getQueryOptions={raffleListingsQueryOptions}
		Card={RaffleCard}
	/>
)
