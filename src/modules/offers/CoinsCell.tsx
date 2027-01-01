import { LunaIcon } from 'assets/icons/mixed/LunaIcon'

interface Props {
	coins: { amount: string; currency: string }[]
}

/** Table cell with coin amounts, or a dash when there are none. */
export const CoinsCell = ({ coins }: Props) => (
	<div className='flex min-w-[160px] justify-start'>
		{!coins.length && (
			<div className='flex h-8 min-w-[54px] items-center justify-center rounded-md bg-dark500 font-heebo text-sm font-medium'>
				-
			</div>
		)}
		{coins.map(({ amount, currency }) => (
			<div
				key={`${amount}_${currency}`}
				className='flex h-8 min-w-[54px] items-center justify-between gap-2 rounded-md bg-dark500 py-1 pl-1 pr-1.5 text-center font-heebo text-sm font-medium'
			>
				<LunaIcon />
				<div>{`${amount} ${currency}`}</div>
			</div>
		))}
	</div>
)
