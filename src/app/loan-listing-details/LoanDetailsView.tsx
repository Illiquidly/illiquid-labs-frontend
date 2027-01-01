'use client'

import { Button } from 'components/ui/button/Button'
import { LinkButton } from 'components/ui/LinkButton'
import { getLoanOfferUrl, LOAN_LISTINGS } from 'constants/routes'
import { LISTING_REFETCH_INTERVAL_MS } from 'modules/listings/constants'
import { getLoanListing } from 'modules/listings/details/listing'
import { ListingDetails } from 'modules/listings/details/ListingDetails'
import { ListingDetailsStatus } from 'modules/listings/details/ListingDetailsStatus'
import { MainActionButton } from 'modules/listings/details/MainActionButton'
import { Loan, LOAN_STATE } from 'modules/loans/api/loansService'
import { LoanCard } from 'modules/loans/LoanCard'
import { LoanOffersTable } from 'modules/loans/offers/LoanOffersTable'
import { useLoanDetail } from 'modules/loans/useLoanDetail'
import { useLoanActions } from './hooks/useLoanActions'
import { LoanStats } from './LoanStats'
import { getSimilarLoansQuery } from './utils/getSimilarLoansQuery'

interface FundOrMakeOfferProps {
	offerHref: string
	onFund: () => void
}

const FundOrMakeOffer = ({ offerHref, onFund }: FundOrMakeOfferProps) => (
	<div className='flex flex-col gap-2 py-2 md:flex-row'>
		<Button size='extraLarge' fullWidth variant='gradient' onClick={onFund}>
			Fund Loan
		</Button>
		<LinkButton href={offerHref} size='extraLarge' fullWidth variant='dark'>
			Make Offer
		</LinkButton>
	</div>
)

interface LoanDetailsProps {
	loan: Loan
}

const LoanDetails = ({ loan }: LoanDetailsProps) => {
	const actions = useLoanActions(loan)
	const { canFund, canRepay, canWithdrawDefaulted } = actions.permissions

	return (
		<ListingDetails
			listing={getLoanListing(loan)}
			listedLabel=''
			isAvailable={loan.loanInfo.state === LOAN_STATE.Published}
			listingsHref={LOAN_LISTINGS}
			ownerActions={actions}
			activity={{
				title: 'Loan Offers',
				table: <LoanOffersTable loan={loan} />,
			}}
			similarListings={{
				title: 'Loan Listings You Might Like',
				getQuery: request => getSimilarLoansQuery(loan.id, request),
				Card: LoanCard,
			}}
		>
			<LoanStats loan={loan} />
			{canFund && (
				<FundOrMakeOffer
					offerHref={getLoanOfferUrl(loan.loanId, loan.borrower)}
					onFund={actions.fund}
				/>
			)}
			<MainActionButton
				actions={[
					{ label: 'Repay Loan', isAllowed: canRepay, onClick: actions.repay },
					{
						label: 'Withdraw Defaulted',
						isAllowed: canWithdrawDefaulted,
						onClick: actions.withdrawDefaulted,
					},
				]}
			/>
		</ListingDetails>
	)
}

interface Props {
	loanId: string
	borrower: string
}

export const LoanDetailsView = ({ loanId, borrower }: Props) => {
	const { data: loan, isLoading } = useLoanDetail(
		loanId,
		borrower,
		LISTING_REFETCH_INTERVAL_MS,
	)

	if (!loan?.loanInfo) {
		return <ListingDetailsStatus isLoading={isLoading} />
	}

	return <LoanDetails loan={loan} />
}
