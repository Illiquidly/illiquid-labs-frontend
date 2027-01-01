import { BadgeContent } from 'modules/listings/card/ListingBadge'
import { LOAN_STATE } from './api/loansService'

export const LOAN_STATES_BY_STATUS = {
	Active: [LOAN_STATE.Published, LOAN_STATE.Started, LOAN_STATE.PendingDefault],
	Inactive: [LOAN_STATE.Ended, LOAN_STATE.Inactive],
	Published: [LOAN_STATE.Published],
	Funded: [LOAN_STATE.Started],
	Defaulted: [LOAN_STATE.PendingDefault],
	Ended: [LOAN_STATE.Ended],
	Withdrawn: [LOAN_STATE.Inactive, LOAN_STATE.Defaulted],
}

export const LOAN_BADGE_BY_STATE: Record<LOAN_STATE, BadgeContent> = {
	[LOAN_STATE.Defaulted]: { className: 'bg-error200', label: 'Ended' },
	[LOAN_STATE.Ended]: { className: 'bg-error200', label: 'Ended' },
	[LOAN_STATE.PendingDefault]: { className: 'bg-error200', label: 'Defaulted' },
	[LOAN_STATE.Published]: { className: 'bg-primary200', label: 'Published' },
	[LOAN_STATE.Started]: { className: 'bg-success200', label: 'Funded' },
	[LOAN_STATE.Inactive]: { className: 'bg-error200', label: 'Inactive' },
}
