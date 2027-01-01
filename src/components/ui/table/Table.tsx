import React from 'react'

export interface TableProps {
	caption?: string
	children?: React.ReactNode
	style?: React.CSSProperties
}
export const Table = ({ style, caption, children }: TableProps) => (
	<div
		style={style}
		className='w-full overflow-hidden overflow-x-scroll relative rounded-button border border-dark500'
	>
		<table className='caption-top bg-dark400 text-gray1000 w-full flex-1 border-collapse [&_caption]:font-bold'>
			{caption && <caption>{caption}</caption>}
			{children}
		</table>
	</div>
)

export default Table
