import { useMutation, useQueryClient } from '@tanstack/react-query'
import { FAVORITES_RAFFLES } from 'constants/useQueryKeys'
import useAddress from 'hooks/useAddress'
import {
	FavoriteRaffleResponse,
	FavoriteRafflesService,
} from 'services/api/favoriteRafflesService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

/** Adds or removes a favorite raffle and updates the favorites cache. */
export default function useFavoriteRaffleMutations() {
	const networkName = getNetworkName()
	const myAddress = useAddress()
	const queryClient = useQueryClient()

	const updateFavoriteRaffleState = (data: FavoriteRaffleResponse) =>
		queryClient.setQueryData(
			[FAVORITES_RAFFLES, networkName, myAddress],
			(old: FavoriteRaffleResponse[] | undefined) => [
				...(old ?? []).filter(favorite => favorite.id !== data.id),
				data,
			],
		)

	const { mutate: addFavoriteRaffle } = useMutation({
		mutationFn: FavoriteRafflesService.addFavoriteRaffle,
		onSuccess: updateFavoriteRaffleState,
	})

	const { mutate: removeFavoriteRaffle } = useMutation({
		mutationFn: FavoriteRafflesService.removeFavoriteRaffle,
		onSuccess: updateFavoriteRaffleState,
	})

	const toggleFavoriteRaffle = (raffleId: string | number, liked: boolean) => {
		const mutate = liked ? removeFavoriteRaffle : addFavoriteRaffle

		mutate({
			network: networkName,
			raffleId: [Number(raffleId)],
			user: myAddress,
		})
	}

	return {
		addFavoriteRaffle,
		removeFavoriteRaffle,
		toggleFavoriteRaffle,
	}
}
