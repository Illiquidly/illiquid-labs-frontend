import { Badge, OverflowTip } from 'components/ui'
import React from 'react'
import { LOAN_STATE } from 'services/api/loansService'

export default function LoanStateBadge({
	loanState,
}: {
	loanState: LOAN_STATE
}) {
	const badge = {
		[LOAN_STATE.Defaulted]: {
			className: 'bg-error200',
			label: 'Ended',
		},
		[LOAN_STATE.Ended]: {
			className: 'bg-error200',
			label: 'Ended',
		},
		[LOAN_STATE.PendingDefault]: {
			className: 'bg-error200',
			label: 'Defaulted',
		},
		[LOAN_STATE.Published]: {
			className: 'bg-primary200',
			label: 'Published',
		},
		[LOAN_STATE.Started]: {
			className: 'bg-success200',
			label: 'Funded',
		},
		[LOAN_STATE.Inactive]: {
			className: 'bg-error200',
			label: 'Inactive',
		},
	}[loanState]

	return (
		<div className='ml-1 flex max-h-[18px]'>
			<OverflowTip>
				<Badge className={badge.className}>{badge.label}</Badge>
			</OverflowTip>
		</div>
	)
}
