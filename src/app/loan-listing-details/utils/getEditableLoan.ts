import { BLOCKS_PER_DAY, DEFAULT_TOKEN_NAME } from 'constants/core'
import { Loan } from 'modules/loans/api/loansService'
import { LoanTermsFormValues } from 'modules/loans/types'

/** Current terms of a loan, as the values its edit form starts with. */
export const getEditableLoan = ({ loanInfo }: Loan): LoanTermsFormValues => ({
	tokenName: DEFAULT_TOKEN_NAME,
	tokenAmount: String(loanInfo.terms?.principle?.amount ?? 0),
	interestRate: String(loanInfo.terms?.interestRate ?? 0),
	loanPeriod: String((loanInfo.terms?.durationInBlocks ?? 0) / BLOCKS_PER_DAY),
	comment: loanInfo.comment ?? '',
})
