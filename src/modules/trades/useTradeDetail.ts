import { useQuery } from '@tanstack/react-query'

import { useNetworkName } from 'modules/wallet/useWallet'
import { tradeQueryOptions } from './tradeQueryOptions'

export const useTradeDetail = (tradeId: string) =>
	useQuery(tradeQueryOptions(useNetworkName(), tradeId))
