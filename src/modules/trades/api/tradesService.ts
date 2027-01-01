import {
	APIGetAllResponse,
	APIPagination,
	NetworkName,
	SortOrder,
} from 'types/common'
import {
	buildListQuery,
	whereContains,
	whereEquals,
	whereIn,
	whereNotIn,
} from 'utils/api/crudFilters'
import { apiClient } from 'utils/http/clients'
import { keysToCamel } from 'utils/js/keysToCamel'
import { CounterTrade } from './counterTradesService'
import { TRADE_STATE, TradeInfo } from './tradeInfo'

export interface Trade {
	id: number
	counterTrades: CounterTrade[]
	network: NetworkName
	tradeId: number
	tradeInfo: TradeInfo
}

interface TradeFilters {
	tradeIds?: string[]
	states?: string[]
	collections?: string[]
	lookingFor?: string[]
	counteredBy?: string[]
	owners?: string[]
	hasLiquidAsset?: boolean
	search?: string
	excludeMyTrades?: boolean
	excludeTrades?: (string | number)[]
	myAddress: string
	favoritesOf?: string
	hasCounterTrades?: boolean
}

/** Hides private trades unless the viewer owns them or is whitelisted. */
const whereVisibleTo = (address?: string) => {
	if (!address) {
		return []
	}

	return [
		{
			$or: [
				{ 'tradeInfo.whitelistedUsers': '[]' },
				{ 'tradeInfo.whitelistedUsers': { $cont: address } },
				{
					'tradeInfo.whitelistedUsers': { $ne: '[]' },
					'tradeInfo.owner': address,
				},
			],
		},
	]
}

const whereHasLiquidAsset = (hasLiquidAsset?: boolean) => {
	if (!hasLiquidAsset) {
		return []
	}

	return [
		{
			$or: [
				{ 'tradeInfo.tokensWanted': { $cont: 'coin' } },
				{ 'tradeInfo.tokensWanted': { $cont: 'cw20Coin' } },
			],
		},
	]
}

/** The API has no "has counter trades" flag, so this matches a counter trade in any state. */
const ANY_COUNTER_TRADE_STATE = Object.values(TRADE_STATE)

const getAllTrades = async (
	network: string,
	filters?: TradeFilters,
	pagination?: APIPagination,
	sort?: SortOrder,
) => {
	const query = buildListQuery({
		join: 'counterTrades.tradeInfo',
		conditions: [
			...whereVisibleTo(filters?.myAddress),
			{ network },
			...whereIn(
				'counterTrade_tradeInfo_join.state',
				filters?.hasCounterTrades ? ANY_COUNTER_TRADE_STATE : undefined,
			),
			...whereIn('tradeId', filters?.tradeIds),
			...whereIn('tradeInfo.state', filters?.states),
			...whereIn(
				'tradeInfo_cw721Assets_collection_join.collectionAddress',
				filters?.collections,
			),
			...whereIn('tradeInfo.nftsWanted.collectionAddress', filters?.lookingFor),
			...whereIn('counterTrade_tradeInfo_join.owner', filters?.counteredBy),
			...whereIn('tradeInfo.owner', filters?.owners),
			...whereHasLiquidAsset(filters?.hasLiquidAsset),
			...whereContains('tradeInfo_cw721Assets_join.allNftInfo', filters?.search),
			...whereNotIn(
				'tradeInfo.owner',
				filters?.excludeMyTrades ? [filters.myAddress] : undefined,
			),
			...whereNotIn('tradeId', filters?.excludeTrades),
			...whereEquals('tradeFavorites.user', filters?.favoritesOf),
		],
		pagination,
		sort,
	})

	return apiClient.get<APIGetAllResponse<Trade>>(`trades?${query}`)
}

/** Asks the backend to re-index the trade from chain and returns the fresh copy. */
const getTrade = async (network: string, tradeId: string) => {
	const trade = await apiClient.patch(
		`trades?network=${network}&tradeId=${tradeId}`,
	)

	return keysToCamel<Trade>(trade)
}

export const TradesService = { getAllTrades, getTrade }
