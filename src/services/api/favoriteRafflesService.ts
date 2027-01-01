import { axios } from 'services/axios'
import { NetworkName } from 'types'
import { buildFavoritesQuery } from './favoritesQuery'

export type FavoriteRaffleRequest = {
	network: NetworkName
	user: string
	raffleId: (string | number)[]
}

export type FavoriteRaffleResponse = {
	id: number
	network: NetworkName
	user: string
	raffles: {
		id: number
		network: NetworkName
		raffleId: number
	}[]
}

export class FavoriteRafflesService {
	static async addFavoriteRaffle({
		network,
		user,
		raffleId,
	}: FavoriteRaffleRequest): Promise<FavoriteRaffleResponse> {
		const response = await axios.patch(
			`/raffle-favorites/add?network=${network}&user=${user}&raffleId=${raffleId}`,
		)

		return response.data
	}

	static async removeFavoriteRaffle({
		network,
		user,
		raffleId,
	}: FavoriteRaffleRequest): Promise<FavoriteRaffleResponse> {
		const response = await axios.patch(
			`/raffle-favorites/remove?network=${network}&user=${user}&raffleId=${raffleId}`,
		)

		return response.data
	}

	static async getFavoriteRaffles(
		{ network }: { network: NetworkName },
		filters?: { users?: string[] },
	): Promise<FavoriteRaffleResponse[]> {
		const response = await axios.get(
			`/raffle-favorites/?${buildFavoritesQuery(network, filters?.users)}`,
		)

		return response.data
	}
}
