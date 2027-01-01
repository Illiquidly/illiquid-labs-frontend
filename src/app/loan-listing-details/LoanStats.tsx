import { LunaIcon } from 'assets/icons/mixed/LunaIcon'
import { fromBaseUnits } from 'modules/blockchain/amounts'
import { ListingStats } from 'modules/listings/details/ListingStats'
import { Loan } from 'modules/loans/api/loansService'
import { getLoanDefaultProgress, getLoanTerms } from 'modules/loans/loanSummary'
import { useLatestBlockHeight } from 'modules/loans/useLatestBlockHeight'
import { pluralize } from 'utils/js/pluralize'

const REPAYMENT_DECIMALS = 3

interface Props {
	loan: Loan
}

export const LoanStats = ({ loan }: Props) => {
	const { data: latestBlockHeight } = useLatestBlockHeight()
	const progress = getLoanDefaultProgress(loan, latestBlockHeight)
	const { amount, currency, interestRate, totalAmountToRepay, durationInDays } =
		getLoanTerms(loan)
	const repaymentAmount =
		fromBaseUnits(totalAmountToRepay).toFixed(REPAYMENT_DECIMALS)

	const stats = [
		{ label: 'Loan Period', value: pluralize(durationInDays, 'day') },
		{
			label: 'Blocks Until Default',
			value: progress ? `${progress.blocksUntilDefault} blocks` : '-',
		},
		{
			label: 'Days Until Default',
			value: progress ? `~ ${progress.daysUntilDefault} days` : '-',
		},
		{
			label: 'Loan Amount',
			value: `${amount} ${currency}`,
			icon: <LunaIcon />,
		},
		{ label: 'Interest Rate (%)', value: `${interestRate} %` },
		{
			label: 'Repayment Amount',
			value: `${repaymentAmount} ${currency ?? ''}`,
			icon: <LunaIcon />,
		},
	]

	return <ListingStats stats={stats} />
}
