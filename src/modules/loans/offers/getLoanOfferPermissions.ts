import { LoanOffer, OFFER_STATE } from 'modules/loans/api/loanOffersService'
import { Loan, LOAN_STATE } from 'modules/loans/api/loansService'

/** What a wallet can do with an offer: the loan's borrower reviews it, its maker takes it back. */
export const getLoanOfferPermissions = (
	{ borrower, loanInfo }: Loan,
	{ offerInfo }: LoanOffer,
	myAddress: string,
) => {
	const { lender, state, depositedFunds } = offerInfo
	const isMyLoan = borrower === myAddress
	const isMyOffer = lender === myAddress
	const isOwner = isMyLoan && !isMyOffer
	const isMaker = isMyOffer && !isMyLoan
	const isPublished = state === OFFER_STATE.Published

	return {
		canReview: isOwner && isPublished && loanInfo.state === LOAN_STATE.Published,
		canWithdraw:
			isMaker && state === OFFER_STATE.Refused && Boolean(depositedFunds),
		canRemove: isMaker && isPublished,
	}
}
