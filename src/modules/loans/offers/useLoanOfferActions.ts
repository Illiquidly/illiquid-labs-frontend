import { LoanOffer } from 'modules/loans/api/loanOffersService'
import { Loan } from 'modules/loans/api/loansService'
import { LoansContract } from 'modules/loans/contract/loansContract'
import { useLoanTransaction } from 'modules/loans/useLoanTransaction'
import { OfferAction } from 'modules/offers/OfferActions'
import { TxReceipt } from 'modules/transactions/types'
import { useAddress } from 'modules/wallet/useAddress'
import { getLoanOfferPermissions } from './getLoanOfferPermissions'

/** What the borrower of a loan, or the maker of an offer on it, can do with that offer. */
export const useLoanOfferActions = (loan: Loan) => {
	const myAddress = useAddress()
	const sendTransaction = useLoanTransaction()
	const { loanId, borrower } = loan

	const runTransaction = (
		{ globalOfferId }: LoanOffer,
		send: () => Promise<TxReceipt>,
	) => sendTransaction({ loanId, borrower, globalOfferId, send })

	const approve = (offer: LoanOffer) =>
		runTransaction(offer, () => LoansContract.acceptOffer(offer.globalOfferId))

	const deny = (offer: LoanOffer) =>
		runTransaction(offer, () => LoansContract.refuseOffer(offer.globalOfferId))

	const withdraw = (offer: LoanOffer) =>
		runTransaction(offer, () =>
			LoansContract.withdrawRefusedOffer(offer.globalOfferId),
		)

	const remove = (offer: LoanOffer) =>
		runTransaction(offer, () => LoansContract.cancelOffer(offer.globalOfferId))

	const getActions = (offer: LoanOffer): OfferAction[] => {
		const permissions = getLoanOfferPermissions(loan, offer, myAddress)

		return [
			{
				label: 'Approve',
				isAllowed: permissions.canReview,
				onClick: () => approve(offer),
			},
			{
				label: 'Deny',
				isAllowed: permissions.canReview,
				variant: 'secondary',
				onClick: () => deny(offer),
			},
			{
				label: 'Withdraw',
				isAllowed: permissions.canWithdraw,
				onClick: () => withdraw(offer),
			},
			{
				label: 'Remove',
				isAllowed: permissions.canRemove,
				onClick: () => remove(offer),
			},
		]
	}

	return { getActions }
}
