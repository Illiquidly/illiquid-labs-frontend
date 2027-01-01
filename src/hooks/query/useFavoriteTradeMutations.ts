import { useMutation, useQueryClient } from '@tanstack/react-query'
import { FAVORITES_TRADES } from 'constants/useQueryKeys'
import useAddress from 'hooks/useAddress'
import {
	FavoriteTradeResponse,
	FavoriteTradesService,
} from 'services/api/favoriteTradesService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

/** Adds or removes a favorite trade and updates the favorites cache. */
export default function useFavoriteTradeMutations() {
	const networkName = getNetworkName()
	const myAddress = useAddress()
	const queryClient = useQueryClient()

	const updateFavoriteTradeState = (data: FavoriteTradeResponse) =>
		queryClient.setQueryData(
			[FAVORITES_TRADES, networkName, myAddress],
			(old: FavoriteTradeResponse[] | undefined) => [
				...(old ?? []).filter(favorite => favorite.id !== data.id),
				data,
			],
		)

	const { mutate: addFavoriteTrade } = useMutation({
		mutationFn: FavoriteTradesService.addFavoriteTrade,
		onSuccess: updateFavoriteTradeState,
	})

	const { mutate: removeFavoriteTrade } = useMutation({
		mutationFn: FavoriteTradesService.removeFavoriteTrade,
		onSuccess: updateFavoriteTradeState,
	})

	const toggleFavoriteTrade = (tradeId: string | number, liked: boolean) => {
		const mutate = liked ? removeFavoriteTrade : addFavoriteTrade

		mutate({
			network: networkName,
			tradeId: [Number(tradeId)],
			user: myAddress,
		})
	}

	return {
		addFavoriteTrade,
		removeFavoriteTrade,
		toggleFavoriteTrade,
	}
}
