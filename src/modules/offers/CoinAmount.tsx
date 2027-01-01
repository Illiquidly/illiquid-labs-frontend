import { LunaIcon } from 'assets/icons/mixed/LunaIcon'

interface Props {
	amount: string | number
	currency: string
}

/** Coins in the summary of an offer, e.g. "5 LUNA". */
export const CoinAmount = ({ amount, currency }: Props) => (
	<div className='mt-2 flex items-center gap-2 rounded-md bg-dark500 py-1 pl-1 pr-1.5 font-heebo text-sm font-medium'>
		<LunaIcon />
		{`${amount} ${currency}`}
	</div>
)
