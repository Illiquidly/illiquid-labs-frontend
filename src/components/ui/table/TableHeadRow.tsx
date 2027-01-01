import React from 'react'
import { cn } from 'utils/cn'

const TableHeadRow = ({
	className,
	...props
}: React.HTMLAttributes<HTMLTableRowElement>) => (
	<tr
		className={cn('border-b border-dark500 h-11 w-full', className)}
		{...props}
	/>
)

export default TableHeadRow
