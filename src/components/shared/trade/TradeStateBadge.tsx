import { Badge, OverflowTip } from 'components/ui'
import { TRADE_STATE } from 'services/api/tradesService'

const TradeStateBadge = ({ tradeState }: { tradeState: TRADE_STATE }) => {
	const badge = {
		[TRADE_STATE.Published]: {
			bg: 'primary200',
			label: 'Published',
		},
		[TRADE_STATE.Refused]: {
			bg: 'error200',
			label: 'Refused',
		},
		[TRADE_STATE.Created]: {
			bg: 'primary200',
			label: 'Created',
		},
		[TRADE_STATE.Countered]: {
			bg: 'success200',
			label: 'Countered',
		},
		[TRADE_STATE.Accepted]: {
			bg: 'error200',
			label: 'Accepted',
		},
		[TRADE_STATE.Cancelled]: {
			bg: 'error200',
			label: 'Cancelled',
		},
	}[tradeState]

	return (
		<div className='ml-1 flex max-h-[18px]'>
			<OverflowTip>
				<Badge bg={badge.bg}>{badge.label}</Badge>
			</OverflowTip>
		</div>
	)
}

export default TradeStateBadge
