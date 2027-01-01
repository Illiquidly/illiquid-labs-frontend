import { ReactNode } from 'react'

import { cn } from 'utils/cn'
import { ConfirmSection } from './ConfirmSection'

interface Props {
	title: string
	/** Step where the values can be changed. */
	editStep: number
	values: { label: string; icon?: ReactNode }[]
	/** Shown when nothing was entered. */
	emptyText?: string
	/** Lets the values fill the available width. */
	isGrowing?: boolean
}

/** Confirmation section that lists what was entered as chips. */
export const ConfirmValues = ({
	title,
	editStep,
	values,
	emptyText,
	isGrowing = false,
}: Props) => (
	<ConfirmSection title={title} editStep={editStep}>
		{values.map(({ label, icon }) => (
			<div
				key={label}
				className={cn(
					'flex items-center gap-2 break-words rounded-card border-0 border-dark500 bg-dark100 px-3 py-1.5 text-center text-base font-medium leading-6 text-gray1000 shadow-[0px_1px_3px_rgba(0,0,0,0.1)] sm:border md:rounded-full',
					isGrowing ? 'grow justify-center' : 'flex-none md:flex-initial',
				)}
			>
				{icon}
				{label}
			</div>
		))}
		{!values.length && (
			<div className='text-base leading-6 text-gray500'>{emptyText}</div>
		)}
	</ConfirmSection>
)
