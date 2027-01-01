import { Badge, OverflowTip } from 'components/ui'
import { useTranslation } from 'next-i18next/pages'
import React from 'react'
import { LOAN_STATE } from 'services/api/loansService'

export default function LoanStateBadge({
	loanState,
}: {
	loanState: LOAN_STATE
}) {
	const { t } = useTranslation()
	const badge = {
		[LOAN_STATE.Defaulted]: {
			className: 'bg-error200',
			translation: 'common:ended',
		},
		[LOAN_STATE.Ended]: {
			className: 'bg-error200',
			translation: 'common:ended',
		},
		[LOAN_STATE.PendingDefault]: {
			className: 'bg-error200',
			translation: 'common:defaulted',
		},
		[LOAN_STATE.Published]: {
			className: 'bg-primary200',
			translation: 'common:published',
		},
		[LOAN_STATE.Started]: {
			className: 'bg-success200',
			translation: 'common:funded',
		},
		[LOAN_STATE.Inactive]: {
			className: 'bg-error200',
			translation: 'common:inactive',
		},
	}[loanState]

	return (
		<div className='ml-1 flex max-h-[18px]'>
			<OverflowTip>
				<Badge className={badge.className}>{t(badge.translation)}</Badge>
			</OverflowTip>
		</div>
	)
}
