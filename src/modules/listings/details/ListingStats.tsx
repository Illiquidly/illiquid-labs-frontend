import { ReactNode } from 'react'

interface Stat {
	label: string
	value: ReactNode
	icon?: ReactNode
	description?: ReactNode
}

/** Labelled number or date, e.g. the repayment amount. */
const ListingStat = ({ label, value, icon, description }: Stat) => (
	<div className='flex w-full flex-col items-start gap-1 rounded-button border border-transparent bg-dark400 p-3 font-body font-semibold'>
		<div className='mb-1 text-sm leading-[17px] text-gray600'>{label}</div>
		<div className='flex items-center overflow-hidden text-base leading-[19px] text-gray1000'>
			{value}
			{icon && <div className='ml-2'>{icon}</div>}
		</div>
		{description && (
			<div className='mb-1 text-sm leading-[17px] text-gray800'>{description}</div>
		)}
	</div>
)

interface Props {
	stats: Stat[]
}

/** Numbers and dates of a loan or raffle. */
export const ListingStats = ({ stats }: Props) => (
	<div className='flex py-2'>
		<div className='grid flex-1 grid-cols-1 gap-2 rounded-lg bg-dark300 p-2.5 sm:grid-cols-3'>
			{stats.map(stat => (
				<ListingStat
					key={stat.label}
					label={stat.label}
					value={stat.value}
					icon={stat.icon}
					description={stat.description}
				/>
			))}
		</div>
	</div>
)
