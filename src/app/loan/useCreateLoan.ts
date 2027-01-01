import { getLoanUrl } from 'constants/routes'
import { LoansContract } from 'modules/loans/contract/loansContract'
import { LoanFormValues } from 'modules/loans/types'
import { useLoanTransaction } from 'modules/loans/useLoanTransaction'

export const useCreateLoan = () => {
	const runTransaction = useLoanTransaction()

	return async ({
		selectedNFTs,
		loanPeriod,
		interestRate,
		tokenAmount,
		coverNFT,
		comment,
	}: LoanFormValues) => {
		const { loanId, borrower, txTerraFinderUrl } = await runTransaction({
			send: () =>
				LoansContract.createLoanListing(
					selectedNFTs,
					loanPeriod,
					interestRate,
					tokenAmount,
					coverNFT,
					comment,
				),
		})

		return {
			transactionUrl: txTerraFinderUrl,
			listingPath: getLoanUrl(loanId, borrower),
		}
	}
}
