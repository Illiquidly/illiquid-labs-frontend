import { queryOptions } from '@tanstack/react-query'

import { NetworkName } from 'types/common'
import { RafflesService } from './api/rafflesService'
import { raffleKeys } from './raffleKeys'

/** A single raffle. Fetching it also makes the backend re-index the raffle from chain. */
export const raffleQueryOptions = (
	networkName: NetworkName,
	raffleId: string,
) =>
	queryOptions({
		queryKey: raffleKeys.detail(networkName, raffleId),
		queryFn: () => RafflesService.getRaffle(networkName, raffleId),
		enabled: Boolean(raffleId),
		// Listings change on chain at any time, so server-rendered data is refreshed on mount.
		staleTime: 0,
	})
