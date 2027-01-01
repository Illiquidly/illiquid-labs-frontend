import React from 'react'
import { cn } from 'utils/cn'

const TableFooterRowCell = ({
	className,
	...props
}: React.TdHTMLAttributes<HTMLTableCellElement>) => (
	<td className={cn('text-left align-top', className)} {...props} />
)

export default TableFooterRowCell
