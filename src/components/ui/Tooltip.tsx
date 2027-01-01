import { ReactNode, useId, useState } from 'react'

interface Props {
	overlay: ReactNode
	children: ReactNode
	/** Checked on hover. Return false to keep the tooltip closed. */
	shouldShow?: () => boolean
}

/** Tooltip shown above its child on hover and focus. */
export const Tooltip = ({
	overlay,
	children,
	shouldShow = () => true,
}: Props) => {
	const tooltipId = useId()
	const [isOpen, setIsOpen] = useState(false)

	const open = () => setIsOpen(shouldShow())
	const close = () => setIsOpen(false)

	return (
		<span
			className='relative inline-flex max-w-full'
			aria-describedby={isOpen ? tooltipId : undefined}
			onMouseEnter={open}
			onMouseLeave={close}
			onFocus={open}
			onBlur={close}
		>
			{children}
			{isOpen && (
				<span
					id={tooltipId}
					role='tooltip'
					className='absolute bottom-full left-1/2 z-dropdown mb-1 max-w-[240px] -translate-x-1/2 rounded-md bg-dark100 px-2 py-1 text-xs leading-4 text-natural50 shadow-small'
				>
					{overlay}
				</span>
			)}
		</span>
	)
}
