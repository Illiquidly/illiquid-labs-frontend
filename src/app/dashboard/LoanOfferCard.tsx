import { LunaIcon } from 'assets/icons/mixed/LunaIcon'
import { getLoanUrl } from 'constants/routes'
import { ListingAttributes } from 'modules/listings/card/ListingAttributes'
import { getLoanListing } from 'modules/listings/details/listing'
import { Loan, LOAN_STATE } from 'modules/loans/api/loansService'
import { LoanDefaultBar } from 'modules/loans/LoanDefaultBar'
import { LOAN_BADGE_BY_STATE } from 'modules/loans/loanListingStates'
import { getLoanDefaultProgress, getLoanTerms } from 'modules/loans/loanSummary'
import { LoanOffersTable } from 'modules/loans/offers/LoanOffersTable'
import { useLatestBlockHeight } from 'modules/loans/useLatestBlockHeight'
import { pluralize } from 'utils/js/pluralize'
import { ATTRIBUTES_CLASS } from './constants'
import { OfferCard } from './OfferCard'

interface Props {
	listing: Loan
}

export const LoanOfferCard = ({ listing: loan }: Props) => {
	const { data: latestBlockHeight } = useLatestBlockHeight()
	const { amount, interestRate, durationInDays } = getLoanTerms(loan)
	const { loanId, borrower, loanInfo } = loan
	const progress =
		loanInfo.state === LOAN_STATE.Started
			? getLoanDefaultProgress(loan, latestBlockHeight)
			: undefined

	return (
		<OfferCard
			href={getLoanUrl(loanId, borrower)}
			listing={getLoanListing(loan)}
			stateBadge={LOAN_BADGE_BY_STATE[loanInfo.state]}
			table={<LoanOffersTable isAttachedToCard loan={loan} />}
		>
			<div className='mb-3 flex'>
				<LoanDefaultBar loan={loan} />
			</div>
			<ListingAttributes
				className={ATTRIBUTES_CLASS}
				rows={[
					[
						{ label: 'Borrow', value: amount ?? 0, icon: <LunaIcon /> },
						{ label: 'Earn', value: `${interestRate}%` },
					],
					[
						{ label: 'Timeframe', value: pluralize(durationInDays, 'day') },
						{
							label: 'Days Until Default',
							value: progress ? `~ ${progress.daysUntilDefault} days` : '-',
							isLabelAtEnd: true,
						},
					],
				]}
			/>
		</OfferCard>
	)
}
