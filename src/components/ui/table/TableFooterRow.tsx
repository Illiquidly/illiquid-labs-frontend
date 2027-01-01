import React from 'react'
import { cn } from 'utils/cn'

const TableFooterRow = ({
	className,
	...props
}: React.HTMLAttributes<HTMLTableRowElement>) => (
	<tr className={cn('w-full', className)} {...props} />
)

export default TableFooterRow
