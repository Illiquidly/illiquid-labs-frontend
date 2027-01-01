import React from 'react'
import {
	AccordionChevronDownIcon,
	AccordionChevronUpIcon,
} from 'assets/icons/mixed'
import { cn } from 'utils/cn'

/** Title text used by Accordion. */
export const AccordionTitle = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('not-italic font-semibold text-base leading-[27px]', className)}
		{...props}
	/>
)

export type AccordionRef = {
	open: () => void
	close: () => void
}

type AccordionProps = {
	children?: React.ReactNode | React.ReactNode[]
	title?: React.ReactNode | string
	icon?: React.ReactNode
}

const Accordion = React.forwardRef<AccordionRef, AccordionProps>(
	(props, ref) => {
		const { children, title, icon } = props
		const [isOpen, setIsOpen] = React.useState(false)

		const open = () => setIsOpen(true)

		const close = () => setIsOpen(false)

		React.useImperativeHandle(ref, () => ({
			open,
			close,
		}))

		return (
			<div className='flex flex-1 flex-col gap-2'>
				<div
					className={cn(
						'w-full flex flex-row justify-between items-center bg-dark300 border-2 rounded-button py-[14.5px] px-[18px] hover:cursor-pointer hover:border-primary100 hover:shadow-focus',
						isOpen
							? 'border-primary100 shadow-focus'
							: 'border-dark500'
					)}
					onClick={() => setIsOpen(prevIsOpen => !prevIsOpen)}
				>
					<div
						className={cn(
							'flex items-center',
							icon ? 'gap-[13px]' : 'gap-0'
						)}
					>
						{icon}
						{title}
					</div>
					{isOpen ? <AccordionChevronUpIcon /> : <AccordionChevronDownIcon />}
				</div>
				<div
					className={cn(
						'w-full transition-all duration-[1.35s] ease-in-out overflow-hidden flex',
						isOpen ? 'max-h-none' : 'max-h-0'
					)}
				>
					{children}
				</div>
			</div>
		)
	}
)

Accordion.defaultProps = {
	children: undefined,
	title: undefined,
	icon: undefined,
}

export default Accordion
