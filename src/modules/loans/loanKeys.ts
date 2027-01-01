import { NetworkName } from 'types/common'

type Id = string | number

/** Loan ids are only unique per borrower, so both are needed to name a loan. */
export const loanKeys = {
	all: ['loans'] as const,
	detail: (networkName: NetworkName, loanId: Id, borrower: string) =>
		[...loanKeys.all, 'detail', networkName, borrower, String(loanId)] as const,
	offers: (networkName: NetworkName, loanId: Id, borrower: string) =>
		[...loanKeys.all, 'offers', networkName, borrower, String(loanId)] as const,
	lists: () => [...loanKeys.all, 'list'] as const,
	listings: (params: object) =>
		[...loanKeys.lists(), 'listings', params] as const,
	similar: (params: object) => [...loanKeys.lists(), 'similar', params] as const,
	withOffers: (activityType: string, request: object) =>
		[...loanKeys.lists(), 'with-offers', activityType, request] as const,
}
