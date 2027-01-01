import { getRaffleMetadata } from 'server/listingMetadata'
import { prefetchRaffle } from 'server/prefetch'
import { PrefetchedQueries } from 'server/PrefetchedQueries'
import { getSearchParam, SearchParams } from 'server/searchParams'
import { RaffleDetailsView } from './RaffleDetailsView'

interface Props {
	searchParams: SearchParams
}

export const generateMetadata = ({ searchParams }: Props) =>
	getRaffleMetadata(searchParams)

const Page = async ({ searchParams }: Props) => {
	const raffleId = await getSearchParam(searchParams, 'raffleId')
	const randomnessProvider = await getSearchParam(
		searchParams,
		'randomnessProvider',
	)

	return (
		<PrefetchedQueries prefetch={prefetchRaffle(raffleId)}>
			<RaffleDetailsView
				raffleId={raffleId}
				isRandomnessProvider={Boolean(randomnessProvider)}
			/>
		</PrefetchedQueries>
	)
}

export default Page
