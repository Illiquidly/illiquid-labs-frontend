import type { Metadata } from 'next'

import { SERVER_VISITOR } from 'server/listings'
import { prefetchListings } from 'server/prefetch'
import { PrefetchedQueries } from 'server/PrefetchedQueries'
import { DEFAULT_LOAN_LISTINGS, loanListingsQueryOptions } from './loanListings'
import { LoanListingsView } from './LoanListingsView'

export const metadata: Metadata = { title: 'Loans' }

/** Rebuilt in the background at most this often, in seconds. */
export const revalidate = 30

const Page = () => (
	<PrefetchedQueries
		prefetch={prefetchListings(
			loanListingsQueryOptions({ ...SERVER_VISITOR, ...DEFAULT_LOAN_LISTINGS }),
		)}
	>
		<LoanListingsView />
	</PrefetchedQueries>
)

export default Page
