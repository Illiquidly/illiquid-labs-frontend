import { Badge, OverflowTip } from 'components/ui'
import React from 'react'
import { RAFFLE_STATE } from 'services/api/rafflesService'

export default function RaffleStateBadge({
	raffleState,
}: {
	raffleState: RAFFLE_STATE
}) {
	const badge = {
		[RAFFLE_STATE.Started]: {
			className: 'bg-primary200',
			label: 'Started',
		},
		[RAFFLE_STATE.Cancelled]: {
			className: 'bg-error200',
			label: 'Cancelled',
		},
		[RAFFLE_STATE.Claimed]: {
			className: 'bg-success200',
			label: 'Claimed',
		},
		[RAFFLE_STATE.Closed]: {
			className: 'bg-warning200',
			label: 'Closed',
		},
		[RAFFLE_STATE.Finished]: {
			className: 'bg-success200',
			label: 'Finished',
		},
		[RAFFLE_STATE.Created]: {
			className: 'bg-primary200',
			label: 'Created',
		},
	}[raffleState]

	return (
		<div className='ml-1 flex max-h-[18px]'>
			<OverflowTip>
				<Badge className={badge.className}>{badge.label}</Badge>
			</OverflowTip>
		</div>
	)
}
