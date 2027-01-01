import { axios } from 'services/axios'
import { NetworkName } from 'types'
import { buildFavoritesQuery } from './favoritesQuery'

export type FavoriteLoanRequest = {
	network: NetworkName
	user: string
	loanId: (string | number)[]
	borrower: string
}

export type FavoriteLoanResponse = {
	id: number
	network: NetworkName
	user: string
	loans: {
		id: number
		network: NetworkName
		loanId: number
	}[]
}

export class FavoriteLoansService {
	static async addFavoriteLoan({
		network,
		user,
		borrower,
		loanId,
	}: FavoriteLoanRequest): Promise<FavoriteLoanResponse> {
		const response = await axios.patch(
			`/loan-favorites/add?network=${network}&user=${user}&loanId=${loanId}&borrower=${borrower}`,
		)

		return response.data
	}

	static async removeFavoriteLoan({
		network,
		user,
		borrower,
		loanId,
	}: FavoriteLoanRequest): Promise<FavoriteLoanResponse> {
		const response = await axios.patch(
			`/loan-favorites/remove?network=${network}&user=${user}&loanId=${loanId}&borrower=${borrower}`,
		)

		return response.data
	}

	static async getFavoriteLoans(
		{ network }: { network: NetworkName },
		filters?: { users?: string[] },
	): Promise<FavoriteLoanResponse[]> {
		const response = await axios.get(
			`/loan-favorites/?${buildFavoritesQuery(network, filters?.users)}`,
		)

		return response.data
	}
}
