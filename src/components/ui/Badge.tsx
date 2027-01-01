import { ComponentProps } from 'react'

import { cn } from 'utils/cn'

/** Pill badge used for listing and offer states. */
export const Badge = ({
	className = 'bg-primary200',
	...divProps
}: ComponentProps<'div'>) => (
	<div
		{...divProps}
		className={cn(
			'rounded-2xl px-2 py-0.5 text-center text-xs font-medium leading-[18px]',
			className,
		)}
	/>
)
