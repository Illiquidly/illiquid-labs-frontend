'use client'

import { FormProvider } from 'react-hook-form'

import { getLoanUrl } from 'constants/routes'
import { getLoanListing } from 'modules/listings/details/listing'
import { ListingDetailsStatus } from 'modules/listings/details/ListingDetailsStatus'
import { Loan } from 'modules/loans/api/loansService'
import { LoanTermsFields } from 'modules/loans/LoanTermsFields'
import { useLoanDetail } from 'modules/loans/useLoanDetail'
import { MakeOffer } from 'modules/offers/MakeOffer'
import { ReviewOfferButton } from 'modules/offers/ReviewOfferButton'
import { useLoanOfferForm } from './hooks/useLoanOfferForm'

/** Terms the user offers to lend under. */
const OfferedTerms = () => (
	<div className='flex flex-1 flex-col gap-4 rounded-lg border border-dark500 bg-dark300 p-4 shadow-small'>
		<div className='flex flex-col gap-0.5'>
			<h2 className='m-0 text-xl font-semibold leading-8 text-gray1000'>
				What would you like to do?
			</h2>
			<div className='text-sm leading-5 text-gray700'>
				Enter the details here and we’ll send it to the user.
			</div>
		</div>
		<div className='flex flex-col'>
			<LoanTermsFields amountLabel='Loan amount' />
		</div>
		<ReviewOfferButton />
	</div>
)

interface LoanOfferProps {
	loan: Loan
}

const LoanOffer = ({ loan }: LoanOfferProps) => {
	const { formMethods, handleSubmit } = useLoanOfferForm(loan)

	return (
		<FormProvider {...formMethods}>
			<MakeOffer
				title='Make Offer'
				listing={getLoanListing(loan)}
				listingHref={getLoanUrl(loan.loanId, loan.borrower)}
				onSubmit={handleSubmit}
			>
				<OfferedTerms />
			</MakeOffer>
		</FormProvider>
	)
}

interface Props {
	loanId: string
	borrower: string
}

export const LoanOfferView = ({ loanId, borrower }: Props) => {
	const { data: loan, isLoading } = useLoanDetail(loanId, borrower)

	if (!loan?.loanInfo) {
		return <ListingDetailsStatus isLoading={isLoading} />
	}

	return <LoanOffer loan={loan} />
}
