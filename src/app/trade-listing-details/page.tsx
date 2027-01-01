import { getTradeMetadata } from 'server/listingMetadata'
import { prefetchTrade } from 'server/prefetch'
import { PrefetchedQueries } from 'server/PrefetchedQueries'
import { getSearchParam, SearchParams } from 'server/searchParams'
import { TradeDetailsView } from './TradeDetailsView'

interface Props {
	searchParams: SearchParams
}

export const generateMetadata = ({ searchParams }: Props) =>
	getTradeMetadata(searchParams)

const Page = async ({ searchParams }: Props) => {
	const tradeId = await getSearchParam(searchParams, 'tradeId')

	return (
		<PrefetchedQueries prefetch={prefetchTrade(tradeId)}>
			<TradeDetailsView tradeId={tradeId} />
		</PrefetchedQueries>
	)
}

export default Page
