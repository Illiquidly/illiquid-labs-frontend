import { Loan, LOAN_STATE } from 'modules/loans/api/loansService'

/** What a wallet can do with a loan in its current state. */
export const getLoanPermissions = (
	{ borrower, loanInfo }: Loan,
	myAddress: string,
) => {
	const { state, activeOffer } = loanInfo
	const isMine = borrower === myAddress
	const isLender = activeOffer?.offerInfo?.lender === myAddress
	const isPublished = state === LOAN_STATE.Published

	return {
		isMine,
		canModify: isMine && isPublished,
		canRepay: isMine && Boolean(activeOffer) && state === LOAN_STATE.Started,
		canFund: !isMine && isPublished,
		canWithdrawDefaulted:
			!isMine && isLender && state === LOAN_STATE.PendingDefault,
	}
}
