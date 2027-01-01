import { BadgeContent } from 'modules/listings/card/ListingBadge'
import { RAFFLE_STATE } from './api/rafflesService'

export const RAFFLE_STATES_BY_STATUS = {
	Started: [RAFFLE_STATE.Started],
	Closed: [RAFFLE_STATE.Closed],
	Finished: [RAFFLE_STATE.Finished],
	Cancelled: [RAFFLE_STATE.Cancelled],
	Claimed: [RAFFLE_STATE.Claimed],
}

export const RAFFLE_BADGE_BY_STATE: Record<RAFFLE_STATE, BadgeContent> = {
	[RAFFLE_STATE.Started]: { className: 'bg-primary200', label: 'Started' },
	[RAFFLE_STATE.Cancelled]: { className: 'bg-error200', label: 'Cancelled' },
	[RAFFLE_STATE.Claimed]: { className: 'bg-success200', label: 'Claimed' },
	[RAFFLE_STATE.Closed]: { className: 'bg-warning200', label: 'Closed' },
	[RAFFLE_STATE.Finished]: { className: 'bg-success200', label: 'Finished' },
	[RAFFLE_STATE.Created]: { className: 'bg-primary200', label: 'Created' },
}
