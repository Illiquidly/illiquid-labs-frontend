import { TRADE_STATE } from 'modules/trades/api/tradeInfo'

export const CLOSED_STATES: TRADE_STATE[] = [
	TRADE_STATE.Cancelled,
	TRADE_STATE.Accepted,
]

export const OPEN_FOR_OFFERS_STATES: TRADE_STATE[] = [
	TRADE_STATE.Published,
	TRADE_STATE.Countered,
]

export const MODIFIABLE_STATES: TRADE_STATE[] = [
	...OPEN_FOR_OFFERS_STATES,
	TRADE_STATE.Created,
]
