import { ReactNode } from 'react'

import { Column, DataTable } from 'components/ui/DataTable'
import { UserCell } from 'modules/profiles/UserCell'
import { useRowsWithProfile } from 'modules/profiles/useRowsWithProfile'

interface Props<Row> {
	rows: Row[]
	getAddress: (row: Row) => string
	/** Shown below the address. Left out when there is no such thing as a comment. */
	getComment?: (row: Row) => string | undefined
	/** What follows the column with the user. */
	columns: Column<Row>[]
	onRowClick?: (row: Row) => void
	/** Squares off the top corners, for a table directly below a card. */
	isAttachedToCard?: boolean
	/** Goes below the table, e.g. a button for the next page. */
	children?: ReactNode
}

/** What each user did with a listing: their offers, or the tickets they bought. */
export const UsersTable = <Row extends { id: number }>({
	rows,
	getAddress,
	getComment,
	columns,
	onRowClick,
	isAttachedToCard,
	children,
}: Props<Row>) => {
	const rowsWithProfile = useRowsWithProfile(rows, getAddress)

	return (
		<div className='flex w-full flex-col pb-11'>
			<DataTable
				isAttachedToCard={isAttachedToCard}
				rows={rowsWithProfile}
				getRowKey={({ id }) => id}
				onRowClick={onRowClick}
				columns={[
					{
						title: 'User',
						className: 'align-top',
						render: row => (
							<UserCell
								profile={row.profile}
								address={getAddress(row)}
								comment={getComment && `''${getComment(row) ?? ''}''`}
							/>
						),
					},
					...columns,
				]}
			/>
			{children}
		</div>
	)
}
