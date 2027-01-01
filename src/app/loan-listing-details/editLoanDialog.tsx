import { openEditDialog } from 'modules/listings/details/openEditDialog'
import { Loan } from 'modules/loans/api/loansService'
import { LoanDetailsStepSchema } from 'modules/loans/loanSchema'
import { LoanTermsFields } from 'modules/loans/LoanTermsFields'
import { getEditableLoan } from './utils/getEditableLoan'

/** Import this file lazily: viewing a loan doesn't need the form. */
export const openEditLoanDialog = (loan: Loan) =>
	openEditDialog({
		schema: LoanDetailsStepSchema,
		defaultValues: getEditableLoan(loan),
		children: <LoanTermsFields amountLabel="Tokens I'm interested in" />,
	})
