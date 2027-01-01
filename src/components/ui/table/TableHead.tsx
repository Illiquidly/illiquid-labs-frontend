import React from 'react'
import { cn } from 'utils/cn'

const TableHead = ({
	className,
	...props
}: React.HTMLAttributes<HTMLTableSectionElement>) => (
	<thead className={cn('w-full', className)} {...props} />
)

export default TableHead
