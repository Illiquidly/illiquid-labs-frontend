import type { Metadata } from 'next'

import { SERVER_VISITOR } from 'server/listings'
import { prefetchListings } from 'server/prefetch'
import { PrefetchedQueries } from 'server/PrefetchedQueries'
import {
	DEFAULT_TRADE_LISTINGS,
	tradeListingsQueryOptions,
} from './tradeListings'
import { TradeListingsView } from './TradeListingsView'

export const metadata: Metadata = { title: 'Trades' }

/** Rebuilt in the background at most this often, in seconds. */
export const revalidate = 30

const Page = () => (
	<PrefetchedQueries
		prefetch={prefetchListings(
			tradeListingsQueryOptions({ ...SERVER_VISITOR, ...DEFAULT_TRADE_LISTINGS }),
		)}
	>
		<TradeListingsView />
	</PrefetchedQueries>
)

export default Page
