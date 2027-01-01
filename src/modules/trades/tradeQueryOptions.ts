import { queryOptions } from '@tanstack/react-query'

import { NetworkName } from 'types/common'
import { TradesService } from './api/tradesService'
import { tradeKeys } from './tradeKeys'

/** A single trade. Fetching it also makes the backend re-index the trade from chain. */
export const tradeQueryOptions = (networkName: NetworkName, tradeId: string) =>
	queryOptions({
		queryKey: tradeKeys.detail(networkName, tradeId),
		queryFn: () => TradesService.getTrade(networkName, tradeId),
		enabled: Boolean(tradeId),
		// Listings change on chain at any time, so server-rendered data is refreshed on mount.
		staleTime: 0,
	})
