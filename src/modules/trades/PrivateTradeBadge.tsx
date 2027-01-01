import { TradeIcon } from 'assets/icons/mixed/TradeIcon'

/** Marks a trade that is reserved for one wallet. */
export const PrivateTradeBadge = () => (
	<div className='flex h-8 w-[29px] items-center justify-center rounded-lg bg-dark400 text-gray1000'>
		<TradeIcon />
	</div>
)
