import { ComponentProps } from 'react'

import { cn } from 'utils/cn'

export const BlueWarning = ({
	className,
	...divProps
}: ComponentProps<'div'>) => (
	<div
		{...divProps}
		className={cn(
			'flex bg-[rgba(45,115,255,0.4)] rounded-button py-2 px-0 justify-center text-center border-[1.5px] border-primary200 items-center text-primary200 text-base leading-[32.37px] font-medium',
			className,
		)}
	/>
)
