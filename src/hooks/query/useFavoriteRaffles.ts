import { useQuery } from '@tanstack/react-query'
import { FAVORITES_RAFFLES } from 'constants/useQueryKeys'
import useAddress from 'hooks/useAddress'
import { FavoriteRafflesService } from 'services/api/favoriteRafflesService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

/** Loads the connected user's favorite raffles. */
export default function useFavoriteRaffles() {
	const networkName = getNetworkName()
	const myAddress = useAddress()

	return useQuery({
		queryKey: [FAVORITES_RAFFLES, networkName, myAddress],
		queryFn: async () =>
			FavoriteRafflesService.getFavoriteRaffles(
				{ network: networkName },
				{
					users: [myAddress],
				},
			),
		enabled: Boolean(myAddress),
		retry: true,
	})
}
