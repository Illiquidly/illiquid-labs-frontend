import { Key, ReactNode } from 'react'

import { cn } from 'utils/cn'

export interface Column<Row> {
	title: string
	render: (row: Row) => ReactNode
	/** The cell holds buttons, so clicking it doesn't count as clicking the row. */
	hasActions?: boolean
	className?: string
}

interface ColumnTitlesProps {
	titles: string[]
}

const ColumnTitles = ({ titles }: ColumnTitlesProps) => (
	<thead>
		<tr className='h-11 border-b border-dark500'>
			{titles.map(title => (
				<th
					key={title}
					className='px-3 py-4 text-left text-xs font-normal uppercase leading-5'
				>
					{title}
				</th>
			))}
		</tr>
	</thead>
)

interface TableRowProps<Row> {
	row: Row
	columns: Column<Row>[]
	onClick?: (row: Row) => void
}

const TableRow = <Row,>({ row, columns, onClick }: TableRowProps<Row>) => (
	<tr
		className={cn(
			'h-20 border-b border-dark500 last:border-b-0 hover:bg-dark300',
			onClick && 'cursor-pointer',
		)}
		onClick={() => onClick?.(row)}
	>
		{columns.map(({ title, render, hasActions, className }) => (
			<td
				key={title}
				className={cn('px-4 py-6 text-left text-sm leading-5', className)}
				onClick={hasActions ? event => event.stopPropagation() : undefined}
			>
				{render(row)}
			</td>
		))}
	</tr>
)

interface Props<Row> {
	columns: Column<Row>[]
	rows: Row[]
	getRowKey: (row: Row) => Key
	onRowClick?: (row: Row) => void
	/** Squares off the top corners, for a table directly below a card. */
	isAttachedToCard?: boolean
}

export const DataTable = <Row,>({
	columns,
	rows,
	getRowKey,
	onRowClick,
	isAttachedToCard = false,
}: Props<Row>) => (
	<div
		className={cn(
			'relative w-full overflow-x-auto rounded-button border border-dark500',
			isAttachedToCard && 'rounded-t-none',
		)}
	>
		<table className='w-full border-collapse bg-dark400 text-gray1000'>
			<ColumnTitles titles={columns.map(({ title }) => title)} />
			<tbody>
				{rows.map(row => (
					<TableRow
						key={getRowKey(row)}
						row={row}
						columns={columns}
						onClick={onRowClick}
					/>
				))}
			</tbody>
		</table>
	</div>
)
