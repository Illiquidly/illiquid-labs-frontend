import { NetworkName } from 'types/common'

type Id = string | number

/**
 * Keys go from general to specific: refreshing `tradeKeys.lists()` refreshes every list
 * of trades, whatever its filters. Anything a request depends on is part of its key.
 */

export const tradeKeys = {
	all: ['trades'] as const,
	detail: (networkName: NetworkName, tradeId: Id) =>
		[...tradeKeys.all, 'detail', networkName, String(tradeId)] as const,
	offers: (networkName: NetworkName, tradeId: Id) =>
		[...tradeKeys.all, 'offers', networkName, String(tradeId)] as const,
	wonOffer: (networkName: NetworkName, tradeId: Id, address: string) =>
		[...tradeKeys.offers(networkName, tradeId), 'won', address] as const,
	lists: () => [...tradeKeys.all, 'list'] as const,
	listings: (params: object) =>
		[...tradeKeys.lists(), 'listings', params] as const,
	similar: (params: object) =>
		[...tradeKeys.lists(), 'similar', params] as const,
	withOffers: (activityType: string, request: object) =>
		[...tradeKeys.lists(), 'with-offers', activityType, request] as const,
}
