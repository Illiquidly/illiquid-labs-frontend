import React from 'react'
import { cn } from 'utils/cn'

const TableBody = ({
	className,
	...props
}: React.HTMLAttributes<HTMLTableSectionElement>) => (
	<tbody className={cn('w-full', className)} {...props} />
)

export default TableBody
