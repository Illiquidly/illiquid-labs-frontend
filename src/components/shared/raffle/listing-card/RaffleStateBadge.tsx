import { Badge, OverflowTip } from 'components/ui'
import { useTranslation } from 'next-i18next/pages'
import React from 'react'
import { RAFFLE_STATE } from 'services/api/rafflesService'

export default function RaffleStateBadge({
	raffleState,
}: {
	raffleState: RAFFLE_STATE
}) {
	const { t } = useTranslation()
	const badge = {
		[RAFFLE_STATE.Started]: {
			className: 'bg-primary200',
			translation: 'common:started',
		},
		[RAFFLE_STATE.Cancelled]: {
			className: 'bg-error200',
			translation: 'common:cancelled',
		},
		[RAFFLE_STATE.Claimed]: {
			className: 'bg-success200',
			translation: 'common:claimed',
		},
		[RAFFLE_STATE.Closed]: {
			className: 'bg-warning200',
			translation: 'common:closed',
		},
		[RAFFLE_STATE.Finished]: {
			className: 'bg-success200',
			translation: 'common:finished',
		},
		[RAFFLE_STATE.Created]: {
			className: 'bg-primary200',
			translation: 'common:created',
		},
	}[raffleState]

	return (
		<div className='ml-1 flex max-h-[18px]'>
			<OverflowTip>
				<Badge className={badge.className}>{t(badge.translation)}</Badge>
			</OverflowTip>
		</div>
	)
}
