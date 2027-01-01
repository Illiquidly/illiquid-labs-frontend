import { LunaIcon } from 'assets/icons/mixed/LunaIcon'
import { getLoanUrl } from 'constants/routes'
import { ListingAttributes } from 'modules/listings/card/ListingAttributes'
import { ListingCard } from 'modules/listings/card/ListingCard'
import { getLoanListing } from 'modules/listings/details/listing'
import { ListingCardProps } from 'modules/listings/types'
import { pluralize } from 'utils/js/pluralize'
import { Loan } from './api/loansService'
import { LoanDefaultBar } from './LoanDefaultBar'
import { LOAN_BADGE_BY_STATE } from './loanListingStates'
import { getLoanTerms } from './loanSummary'

const getTermAttributes = (loan: Loan) => {
	const { amount, interestRate, durationInDays } = getLoanTerms(loan)

	return [
		{ label: 'Borrow', value: Number(amount ?? 0), icon: <LunaIcon /> },
		{ label: 'Earn', value: `${Number(interestRate)}%` },
		{ label: 'Timeframe', value: pluralize(durationInDays, 'day') },
	]
}

export const LoanCard = ({
	listing: loan,
	isCompact,
	isPriority,
}: ListingCardProps<Loan>) => {
	const { loanId, borrower, loanInfo } = loan

	return (
		<ListingCard
			listing={getLoanListing(loan)}
			href={getLoanUrl(loanId, borrower)}
			isPriority={isPriority}
			stateBadge={LOAN_BADGE_BY_STATE[loanInfo.state]}
			divider={<LoanDefaultBar loan={loan} />}
		>
			<ListingAttributes
				rows={[getTermAttributes(loan)]}
				isCompact={isCompact}
				className='h-16'
			/>
		</ListingCard>
	)
}
