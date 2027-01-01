import { useQuery } from '@tanstack/react-query'
import { FAVORITES_LOANS } from 'constants/useQueryKeys'
import useAddress from 'hooks/useAddress'
import { FavoriteLoansService } from 'services/api/favoriteLoansService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

/** Loads the connected user's favorite loans. */
export default function useFavoriteLoans() {
	const networkName = getNetworkName()
	const myAddress = useAddress()

	return useQuery({
		queryKey: [FAVORITES_LOANS, networkName, myAddress],
		queryFn: async () =>
			FavoriteLoansService.getFavoriteLoans(
				{ network: networkName },
				{
					users: [myAddress],
				},
			),
		enabled: Boolean(myAddress),
		retry: true,
	})
}
