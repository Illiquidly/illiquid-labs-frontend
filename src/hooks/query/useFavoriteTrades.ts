import { useQuery } from '@tanstack/react-query'
import { FAVORITES_TRADES } from 'constants/useQueryKeys'
import useAddress from 'hooks/useAddress'
import { FavoriteTradesService } from 'services/api/favoriteTradesService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

/** Loads the connected user's favorite trades. */
export default function useFavoriteTrades() {
	const networkName = getNetworkName()
	const myAddress = useAddress()

	return useQuery({
		queryKey: [FAVORITES_TRADES, networkName, myAddress],
		queryFn: async () =>
			FavoriteTradesService.getFavoriteTrades(
				{ network: networkName },
				{
					users: [myAddress],
				},
			),
		enabled: Boolean(myAddress),
		retry: true,
	})
}
