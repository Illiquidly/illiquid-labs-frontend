import { RequestQueryBuilder } from '@nestjsx/crud-request'
import { NetworkName } from 'types'

/** Builds the shared nestjsx search query used by favorite listing endpoints. */
export const buildFavoritesQuery = (
	network: NetworkName,
	users?: string[]
) => {
	const queryBuilder = RequestQueryBuilder.create()

	queryBuilder.search({
		$and: [
			{
				network,
			},
			...(users?.length
				? [
						{
							user: {
								$in: users,
							},
						},
				  ]
				: []),
		],
	})

	return queryBuilder.query()
}
