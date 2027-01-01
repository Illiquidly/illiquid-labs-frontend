import { toBaseUnits } from 'modules/blockchain/amounts'
import { postTransaction } from 'modules/blockchain/postTransaction'
import { executeLoanContract } from './messages'

/** Base units paid on top of the amount owed. */
const REPAY_TOLERANCE = 10

/** Lends on the terms the borrower asked for. */
export const fundLoan = async (
	loanId: number,
	borrower: string,
	amountNative: number | string,
	comment?: string,
) =>
	postTransaction(
		executeLoanContract(
			{
				accept_loan: {
					loan_id: loanId,
					borrower,
					...(comment ? { comment } : {}),
				},
			},
			{ luna: toBaseUnits(amountNative) },
		),
	)

/** `totalAmountToRepay` is in base units. */
export const repayBorrowedFunds = async (
	loanId: number,
	totalAmountToRepay: string,
) =>
	postTransaction(
		executeLoanContract(
			{ repay_borrowed_funds: { loan_id: loanId } },
			{ luna: String(Number(totalAmountToRepay) + REPAY_TOLERANCE) },
		),
	)

/** Gives the lender the NFTs of a loan that wasn't repaid in time. */
export const withdrawDefaultedLoan = async (loanId: number, borrower: string) =>
	postTransaction(
		executeLoanContract({
			withdraw_defaulted_loan: { loan_id: loanId, borrower },
		}),
	)
