import React from 'react'
import {
	AccordionChevronDownIcon,
	AccordionChevronUpIcon,
} from 'assets/icons/mixed'
import { cn } from 'utils/cn'

/** Body copy used inside AccordionCard. */
export const AccordionCardText = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-[Heebo] sm:font-[Inter] not-italic font-normal sm:font-medium text-sm sm:text-base leading-5 sm:leading-7 pb-2 sm:pb-[10px]",
			className
		)}
		{...props}
	/>
)

/** Title text used by AccordionCard. */
export const AccordionCardTitle = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('not-italic font-semibold text-base leading-[27px]', className)}
		{...props}
	/>
)

export type AccordionCardRef = {
	open: () => void
	close: () => void
}

type AccordionCardProps = {
	children?: React.ReactNode | React.ReactNode[]
	title?: React.ReactNode | string
	icon?: React.ReactNode
}

const AccordionCard = React.forwardRef<AccordionCardRef, AccordionCardProps>(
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
				<div className='w-full flex flex-col justify-start bg-dark600 border border-dark500 rounded-button hover:cursor-pointer'>
					<div
						onClick={() => setIsOpen(prevIsOpen => !prevIsOpen)}
						className='flex justify-between items-center p-[15px]'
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
							'pl-[15px] pr-[15px] w-full transition-all duration-150 ease-in-out overflow-hidden flex',
							isOpen ? 'pb-[15px] max-h-none' : 'pb-0 max-h-0'
						)}
					>
						{children}
					</div>
				</div>
			</div>
		)
	}
)

AccordionCard.defaultProps = {
	children: undefined,
	title: undefined,
	icon: undefined,
}

export default AccordionCard
