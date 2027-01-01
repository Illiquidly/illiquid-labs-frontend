import React from 'react'
import { cn } from 'utils/cn'

const FieldContainer = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('flex flex-col relative pb-[26px] flex-1', className)}
		{...props}
	/>
)

export default FieldContainer
