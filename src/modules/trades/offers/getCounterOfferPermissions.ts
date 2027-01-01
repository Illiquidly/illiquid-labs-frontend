import { CounterTrade } from 'modules/trades/api/counterTradesService'
import { TRADE_STATE } from 'modules/trades/api/tradeInfo'
import { Trade } from 'modules/trades/api/tradesService'

/** An offer in one of these still holds its assets until the maker withdraws them. */
const REJECTED_STATES: TRADE_STATE[] = [
	TRADE_STATE.Refused,
	TRADE_STATE.Cancelled,
]

/** What a wallet can do with an offer: the trade's owner reviews it, its maker takes it back. */
export const getCounterOfferPermissions = (
	{ tradeInfo: trade }: Trade,
	{ tradeInfo: offer }: CounterTrade,
	myAddress: string,
) => {
	const isMyTrade = trade.owner === myAddress
	const isMyOffer = offer.owner === myAddress
	const isOwner = isMyTrade && !isMyOffer
	const isMaker = isMyOffer && !isMyTrade
	const isPublished = offer.state === TRADE_STATE.Published

	return {
		canReview: isOwner && isPublished && trade.state === TRADE_STATE.Countered,
		canWithdrawFromTrade:
			isOwner &&
			trade.state === TRADE_STATE.Accepted &&
			offer.state === TRADE_STATE.Accepted &&
			!offer.assetsWithdrawn,
		canWithdraw:
			isMaker && REJECTED_STATES.includes(offer.state) && !offer.assetsWithdrawn,
		canRemove: isMaker && isPublished,
		// An offer stays unpublished when its last transaction message didn't go through.
		canPublish:
			isMaker &&
			offer.state === TRADE_STATE.Created &&
			trade.state !== TRADE_STATE.Accepted &&
			!offer.assetsWithdrawn,
	}
}
