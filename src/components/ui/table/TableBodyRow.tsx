import React from 'react'
import { cn } from 'utils/cn'

const TableBodyRow = ({
	className,
	...props
}: React.HTMLAttributes<HTMLTableRowElement>) => (
	<tr
		className={cn(
			'border-b border-dark500 h-20 w-full hover:bg-dark300 hover:cursor-pointer last:border-b-0',
			className,
		)}
		{...props}
	/>
)

export default TableBodyRow
