import React, { useId, useState } from 'react'
import { cn } from 'utils/cn'

export interface TooltipProps {
	overlay: React.ReactNode
	children: React.ReactElement
	placement?: 'top' | 'bottom'
	visible?: boolean
}

/** Hover tooltip used by overflow labels and help icons. */
export const Tooltip = ({
	overlay,
	children,
	placement = 'top',
	visible,
}: TooltipProps) => {
	const tooltipId = useId()
	const [hovered, setHovered] = useState(false)
	const show = visible ?? hovered

	return (
		<span
			className='relative inline-flex max-w-full'
			aria-describedby={show ? tooltipId : undefined}
			onMouseEnter={() => setHovered(true)}
			onMouseLeave={() => setHovered(false)}
			onFocus={() => setHovered(true)}
			onBlur={() => setHovered(false)}
		>
			{children}
			{show && (
				<span
					id={tooltipId}
					role='tooltip'
					className={cn(
						'absolute left-1/2 z-dropdown max-w-[240px] -translate-x-1/2 rounded-md bg-dark100 px-2 py-1 text-xs leading-4 text-natural50 shadow-small',
						placement === 'top' ? 'bottom-full mb-1' : 'top-full mt-1',
					)}
				>
					{overlay}
				</span>
			)}
		</span>
	)
}

export default Tooltip
