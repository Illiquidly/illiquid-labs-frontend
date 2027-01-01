import {
	fundLoan,
	repayBorrowedFunds,
	withdrawDefaultedLoan,
} from './loanFunds'
import {
	cancelLoanListing,
	createLoanListing,
	modifyLoanListing,
} from './loanListing'
import {
	acceptOffer,
	cancelOffer,
	makeLoanOffer,
	refuseOffer,
	withdrawRefusedOffer,
} from './loanOffers'

export const LoansContract = {
	createLoanListing,
	modifyLoanListing,
	cancelLoanListing,
	makeLoanOffer,
	cancelOffer,
	withdrawRefusedOffer,
	acceptOffer,
	refuseOffer,
	fundLoan,
	repayBorrowedFunds,
	withdrawDefaultedLoan,
}
