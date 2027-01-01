import React from 'react'
import { cn } from 'utils/cn'

const TableBodyRowCell = ({
	className,
	...props
}: React.TdHTMLAttributes<HTMLTableCellElement>) => (
	<td
		className={cn(
			'text-left px-4 py-6 align-middle text-sm leading-5 text-gray1000',
			className,
		)}
		{...props}
	/>
)

export default TableBodyRowCell
