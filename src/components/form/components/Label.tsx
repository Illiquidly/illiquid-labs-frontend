import React from 'react'
import { cn } from 'utils/cn'

const Label = ({
	className,
	...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) => (
	<label
		className={cn(
			'font-semibold text-base leading-5 block pb-1.5',
			className
		)}
		{...props}
	/>
)

export default Label
