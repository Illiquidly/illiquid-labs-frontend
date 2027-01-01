import React from 'react'
import { cn } from 'utils/cn'

const TableHeadRowCell = ({
	className,
	...props
}: React.TdHTMLAttributes<HTMLTableCellElement>) => (
	<td
		className={cn(
			'text-left px-3 py-4 align-middle uppercase text-xs leading-5 text-gray1000',
			className,
		)}
		{...props}
	/>
)

export default TableHeadRowCell
