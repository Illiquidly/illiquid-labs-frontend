import { BadgeContent } from 'modules/listings/card/ListingBadge'
import { TRADE_STATE } from './api/tradeInfo'

/** Backend states behind each status filter. The keys double as the visible labels. */
export const TRADE_STATES_BY_STATUS = {
	Active: [TRADE_STATE.Published, TRADE_STATE.Countered],
	Inactive: [TRADE_STATE.Cancelled, TRADE_STATE.Accepted],
	Cancelled: [TRADE_STATE.Cancelled],
	Published: [TRADE_STATE.Published],
	Countered: [TRADE_STATE.Countered],
	Accepted: [TRADE_STATE.Accepted],
}

export const TRADE_BADGE_BY_STATE: Record<TRADE_STATE, BadgeContent> = {
	[TRADE_STATE.Published]: { className: 'bg-primary200', label: 'Published' },
	[TRADE_STATE.Refused]: { className: 'bg-error200', label: 'Refused' },
	[TRADE_STATE.Created]: { className: 'bg-primary200', label: 'Created' },
	[TRADE_STATE.Countered]: { className: 'bg-success200', label: 'Countered' },
	[TRADE_STATE.Accepted]: { className: 'bg-error200', label: 'Accepted' },
	[TRADE_STATE.Cancelled]: { className: 'bg-error200', label: 'Cancelled' },
}
