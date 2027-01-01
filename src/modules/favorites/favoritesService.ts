import { NetworkName } from 'types/common'
import { whereIn } from 'utils/api/crudFilters'
import { buildCrudQuery } from 'utils/api/crudQuery'
import { apiClient } from 'utils/http/clients'

export type FavoriteListingType = 'trade' | 'loan' | 'raffle'

/** One user's favorites. The API names the list after the listing type. */
export type Favorites = {
	id: number
	network: NetworkName
	user: string
} & Partial<Record<`${FavoriteListingType}s`, { id: number }[]>>

export interface UpdateFavoriteRequest {
	action: 'add' | 'remove'
	network: NetworkName
	user: string
	/** On-chain id of the trade, loan or raffle. */
	listingId: string | number
	/** Loan ids are only unique per borrower, so loans need this too. */
	borrower?: string
}

const getFavorites = async (
	listingType: FavoriteListingType,
	network: NetworkName,
	user: string,
) => {
	const query = buildCrudQuery({
		search: { $and: [{ network }, ...whereIn('user', [user])] },
	})

	return apiClient.get<Favorites[]>(`${listingType}-favorites/?${query}`)
}

const updateFavorite = async (
	listingType: FavoriteListingType,
	{ action, network, user, listingId, borrower }: UpdateFavoriteRequest,
) => {
	const borrowerParam = borrower ? `&borrower=${borrower}` : ''

	return apiClient.patch<Favorites>(
		`${listingType}-favorites/${action}?network=${network}&user=${user}&${listingType}Id=${listingId}${borrowerParam}`,
	)
}

export const FavoritesService = { getFavorites, updateFavorite }
