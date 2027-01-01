import { cn } from 'utils/cn'
import { clamp } from 'utils/js/collections'
import { Loan, LOAN_STATE } from './api/loansService'
import { getLoanDefaultProgress } from './loanSummary'
import { useLatestBlockHeight } from './useLatestBlockHeight'

/** From here on the loan is about to default and the bar turns red. */
const WARNING_PERCENTAGE = 90

const SETTLED_STATES: LOAN_STATE[] = [
	LOAN_STATE.Inactive,
	LOAN_STATE.Defaulted,
	LOAN_STATE.Ended,
]

interface Props {
	loan: Loan
}

/** Shows how much of the loan period has passed. Empty for unfunded and settled loans. */
export const LoanDefaultBar = ({ loan }: Props) => {
	const { data: latestBlockHeight } = useLatestBlockHeight()
	const isSettled = SETTLED_STATES.includes(loan.loanInfo.state)
	const { percentage = 0 } =
		getLoanDefaultProgress(loan, latestBlockHeight) ?? {}
	const width = isSettled ? 0 : clamp(percentage, 0, 100)

	return (
		<div className='relative mt-2 flex flex-1 flex-col overflow-hidden rounded border-[1.5px] border-solid border-dark500'>
			<div
				className={cn(
					'h-1',
					width > WARNING_PERCENTAGE ? 'bg-error200' : 'bg-success200',
				)}
				style={{ width: `${width}%` }}
			/>
		</div>
	)
}
