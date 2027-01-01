import { getLoanPermissions } from 'app/loan-listing-details/utils/getLoanPermissions'
import { ConfirmModal } from 'components/dialogs/lazyModals'
import { openModal } from 'components/dialogs/openModal'
import { LOAN_CREATE_LISTING } from 'constants/routes'
import { removeListing } from 'modules/listings/details/removeListing'
import { Loan } from 'modules/loans/api/loansService'
import { LoansContract } from 'modules/loans/contract/loansContract'
import { useLoanTransaction } from 'modules/loans/useLoanTransaction'
import { TxReceipt } from 'modules/transactions/types'
import { useAddress } from 'modules/wallet/useAddress'
import { getShortText } from 'utils/js/getShortText'

const ADDRESS_LETTERS = 8

/** What the viewer can do with a loan, and the dialogs and transactions to do it. */
export const useLoanActions = (loan: Loan) => {
	const myAddress = useAddress()
	const sendTransaction = useLoanTransaction()
	const { loanId, borrower, loanInfo } = loan
	const { activeOffer, terms } = loanInfo

	const runTransaction = (send: () => Promise<TxReceipt>) =>
		sendTransaction({ loanId, borrower, send })

	const edit = async () => {
		const { openEditLoanDialog } =
			await import('app/loan-listing-details/editLoanDialog')
		const { loanPeriod, interestRate, tokenAmount, comment } =
			await openEditLoanDialog(loan)

		await runTransaction(() =>
			LoansContract.modifyLoanListing(
				loanId,
				loanPeriod,
				interestRate,
				tokenAmount,
				comment,
			),
		)
	}

	const remove = () =>
		removeListing({
			consequence:
				'This action cannot be undone and you will lose any current counter offers!',
			remove: () => runTransaction(() => LoansContract.cancelLoanListing(loanId)),
			createHref: LOAN_CREATE_LISTING,
		})

	const fund = async () => {
		const comment = await openModal(ConfirmModal, {
			title: 'Fund Loan Listing',
			message: `Are you sure you’d like to fund listing from ${getShortText(borrower, ADDRESS_LETTERS)} ?`,
			details: 'Feel free to include a message. How exciting!',
			confirmationLabel: 'Yes, I’m absolutely sure. Fund this listing!',
			hasComment: true,
			cancelLabel: 'Back to Listing',
			submitLabel: 'Fund Loan',
		})

		await runTransaction(() =>
			LoansContract.fundLoan(loanId, borrower, terms.principle.amount, comment),
		)
	}

	const repay = async () => {
		if (!activeOffer) {
			return
		}

		await runTransaction(() =>
			LoansContract.repayBorrowedFunds(
				loanId,
				activeOffer.offerInfo.terms.totalAmountToRepay,
			),
		)
	}

	const withdrawDefaulted = () =>
		runTransaction(() => LoansContract.withdrawDefaultedLoan(loanId, borrower))

	return {
		permissions: getLoanPermissions(loan, myAddress),
		edit,
		remove,
		fund,
		repay,
		withdrawDefaulted,
	}
}
