import { yupResolver } from '@hookform/resolvers/yup'
import { Resolver, useForm } from 'react-hook-form'

import { LoanOfferPreview } from 'app/loan-offer/LoanOfferPreview'
import { ConfirmModal } from 'components/dialogs/lazyModals'
import { openModal } from 'components/dialogs/openModal'
import { DEFAULT_TOKEN_NAME } from 'constants/core'
import { getLoanUrl, LOAN_LISTINGS } from 'constants/routes'
import { Loan } from 'modules/loans/api/loansService'
import { LoansContract } from 'modules/loans/contract/loansContract'
import { LoanDetailsStepSchema } from 'modules/loans/loanSchema'
import { LoanTermsFormValues } from 'modules/loans/types'
import { useLoanTransaction } from 'modules/loans/useLoanTransaction'
import { showOfferSent } from 'modules/offers/showOfferSent'

/** Form for a loan offer. Submitting it opens the review, then sends the offer. */
export const useLoanOfferForm = (loan: Loan) => {
	const runTransaction = useLoanTransaction()
	const { loanId, borrower } = loan
	const listingHref = getLoanUrl(loanId, borrower)

	const formMethods = useForm<LoanTermsFormValues>({
		mode: 'all',
		resolver: yupResolver(
			LoanDetailsStepSchema,
		) as unknown as Resolver<LoanTermsFormValues>,
		defaultValues: { tokenName: DEFAULT_TOKEN_NAME },
	})

	const sendOffer = async (terms: LoanTermsFormValues) => {
		await openModal(ConfirmModal, {
			title: 'Send Loan Offer',
			message: 'Are you sure you’d like to offer the items below?',
			details:
				'You’ll be able to remove your offer but only if it’s not accepted by the listing owner.',
			hasLargeTitle: true,
			link: { label: 'Back to Listing', href: listingHref },
			cancelLabel: 'Edit Offer',
			submitLabel: 'Submit Offer',
			children: <LoanOfferPreview loan={loan} terms={terms} />,
		})

		await runTransaction({
			loanId,
			borrower,
			send: () =>
				LoansContract.makeLoanOffer(
					loanId,
					borrower,
					terms.loanPeriod,
					terms.interestRate,
					terms.tokenAmount,
					terms.comment,
				),
		})

		formMethods.reset()
		showOfferSent({ owner: borrower, listingsHref: LOAN_LISTINGS, listingHref })
	}

	return { formMethods, handleSubmit: formMethods.handleSubmit(sendOffer) }
}
