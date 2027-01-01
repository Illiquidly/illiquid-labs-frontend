import type { Metadata } from 'next'

import { SERVER_VISITOR } from 'server/listings'
import { prefetchListings } from 'server/prefetch'
import { PrefetchedQueries } from 'server/PrefetchedQueries'
import {
	DEFAULT_RAFFLE_LISTINGS,
	raffleListingsQueryOptions,
} from './raffleListings'
import { RaffleListingsView } from './RaffleListingsView'

export const metadata: Metadata = { title: 'Raffles' }

/** Rebuilt in the background at most this often, in seconds. */
export const revalidate = 30

const Page = () => (
	<PrefetchedQueries
		prefetch={prefetchListings(
			raffleListingsQueryOptions({
				...SERVER_VISITOR,
				...DEFAULT_RAFFLE_LISTINGS,
			}),
		)}
	>
		<RaffleListingsView />
	</PrefetchedQueries>
)

export default Page
