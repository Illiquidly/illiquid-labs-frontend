import { getLoanMetadata } from 'server/listingMetadata'
import { prefetchLoan } from 'server/prefetch'
import { PrefetchedQueries } from 'server/PrefetchedQueries'
import { getSearchParam, SearchParams } from 'server/searchParams'
import { LoanDetailsView } from './LoanDetailsView'

interface Props {
	searchParams: SearchParams
}

export const generateMetadata = ({ searchParams }: Props) =>
	getLoanMetadata(searchParams)

const Page = async ({ searchParams }: Props) => {
	const loanId = await getSearchParam(searchParams, 'loanId')
	const borrower = await getSearchParam(searchParams, 'borrower')

	return (
		<PrefetchedQueries prefetch={prefetchLoan(loanId, borrower)}>
			<LoanDetailsView loanId={loanId} borrower={borrower} />
		</PrefetchedQueries>
	)
}

export default Page
