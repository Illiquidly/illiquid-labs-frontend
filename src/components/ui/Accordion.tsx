import { ReactNode, useState } from 'react'

import { AccordionChevronDownIcon } from 'assets/icons/mixed/AccordionChevronDownIcon'
import { AccordionChevronUpIcon } from 'assets/icons/mixed/AccordionChevronUpIcon'
import { cn } from 'utils/cn'

const CLASS_BY_VARIANT = {
	filter: {
		root: 'flex flex-1 flex-col gap-2',
		header:
			'w-full rounded-button border-2 border-dark500 bg-dark300 px-4.5 py-3.5 font-semibold leading-[27px] hover:border-primary100 hover:shadow-focus',
		openHeader: 'border-primary100 shadow-focus',
		content: 'flex w-full',
	},
	card: {
		root: 'flex flex-1 flex-col rounded-button border border-dark500 bg-dark600',
		header: 'w-full p-4',
		openHeader: '',
		content: 'px-4 pb-4',
	},
}

interface Props {
	title: string
	icon?: ReactNode
	variant?: keyof typeof CLASS_BY_VARIANT
	children: ReactNode
}

export const Accordion = ({
	title,
	icon,
	variant = 'filter',
	children,
}: Props) => {
	const [isOpen, setIsOpen] = useState(false)
	const classes = CLASS_BY_VARIANT[variant]

	return (
		<div className={classes.root}>
			<button
				type='button'
				aria-expanded={isOpen}
				className={cn(
					'flex items-center justify-between text-left text-base',
					classes.header,
					isOpen && classes.openHeader,
				)}
				onClick={() => setIsOpen(!isOpen)}
			>
				<span className='flex items-center gap-3'>
					{icon}
					{title}
				</span>
				{isOpen ? <AccordionChevronUpIcon /> : <AccordionChevronDownIcon />}
			</button>
			{isOpen && <div className={classes.content}>{children}</div>}
		</div>
	)
}
