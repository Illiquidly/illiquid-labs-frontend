import React from 'react'
import { cn } from 'utils/cn'

const Error = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'absolute left-0 bottom-1 text-sm text-error100',
			className
		)}
		{...props}
	/>
)

export default Error
