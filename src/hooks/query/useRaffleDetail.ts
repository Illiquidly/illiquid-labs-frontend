import { useQuery } from '@tanstack/react-query'
import { RAFFLE } from 'constants/useQueryKeys'
import { RafflesService } from 'services/api/rafflesService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

type UseRaffleDetailOptions = {
	refetchInterval?: number
}

/** Loads a single raffle listing by id. */
export default function useRaffleDetail(
	raffleId?: string | string[],
	options: UseRaffleDetailOptions = {},
) {
	const networkName = getNetworkName()

	return useQuery({
		queryKey: [RAFFLE, raffleId, networkName],
		queryFn: async () =>
			RafflesService.getRaffle(networkName, raffleId as string),
		retry: true,
		...options,
	})
}
