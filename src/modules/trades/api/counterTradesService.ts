import { APIGetAllResponse, APIPagination, NetworkName } from 'types/common'
import { buildListQuery, whereIn } from 'utils/api/crudFilters'
import { apiClient } from 'utils/http/clients'
import { keysToCamel } from 'utils/js/keysToCamel'
import { TradeInfo } from './tradeInfo'

export interface CounterTrade {
	id: number
	network: NetworkName
	tradeId: number
	counterId: number
	trade: { id: number; network: NetworkName; tradeId: number }
	tradeInfo: TradeInfo
}

interface CounterTradeFilters {
	tradeIds?: string[]
	states?: string[]
	owners?: string[]
}

const getAllCounterTrades = async (
	network: string,
	filters?: CounterTradeFilters,
	pagination?: APIPagination,
) => {
	const query = buildListQuery({
		conditions: [
			{ network },
			...whereIn('trade.tradeId', filters?.tradeIds),
			...whereIn('tradeInfo.state', filters?.states),
			...whereIn('tradeInfo.owner', filters?.owners),
		],
		pagination,
	})

	return apiClient.get<APIGetAllResponse<CounterTrade>>(
		`counter-trades?${query}`,
	)
}

/** Asks the backend to re-index the counter trade from chain and returns the fresh copy. */
const getCounterTrade = async (
	network: string,
	tradeId: string | number,
	counterId: string | number,
) => {
	const counterTrade = await apiClient.patch(
		`counter-trades?network=${network}&tradeId=${tradeId}&counterId=${counterId}`,
	)

	return keysToCamel<CounterTrade>(counterTrade)
}

export const CounterTradesService = { getAllCounterTrades, getCounterTrade }
