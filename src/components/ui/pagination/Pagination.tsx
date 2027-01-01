import {
	ChevronLeftSmallIcon,
	ChevronRightSmallIcon,
} from 'assets/icons/24ptOutline'
import React from 'react'
import { cn } from 'utils/cn'
import { Button } from '../button'

interface PaginationProps {
	currentPage: number
	pageCount?: number
	setPage: React.Dispatch<React.SetStateAction<number>>
}
const Pagination: React.FC<PaginationProps> = ({
	currentPage,
	pageCount = 1,
	setPage,
}) => {
	const pageArray = [-1, 0, 1, 2]
		.map(v => currentPage + v)
		.filter(page => page > 0 && page <= pageCount)
	const paginationButtonClass = '!p-0 !w-[36px] !h-[36px]'

	return (
		<div className='flex-1 grid grid-cols-[1fr_auto] h-9'>
			<div className='flex items-center gap-2'>
				<Button
					className={paginationButtonClass}
					disabled={currentPage === 1}
					variant='dark'
					onClick={() => setPage(prev => prev - 1)}
				>
					<ChevronLeftSmallIcon />
				</Button>
				{!pageArray.includes(1) && (
					<>
						<div
							className={cn(
								'flex items-center justify-center w-6 h-6 opacity-100 rounded-full hover:cursor-pointer hover:opacity-90',
								currentPage === 1
									? 'text-gray1000 bg-dark500'
									: 'text-dark500 bg-transparent'
							)}
							onClick={() => {
								setPage(1)
							}}
						>
							<div className="font-[Inter] not-italic font-semibold text-xs leading-4">
								1
							</div>
						</div>
						<div className='flex items-center justify-center w-6 h-6 rounded-full text-dark500 bg-transparent pointer-events-none opacity-100'>
							<div className="font-[Inter] not-italic font-semibold text-xs leading-4">
								...
							</div>
						</div>
					</>
				)}
				{pageArray.map(page => {
					return (
						<div
							key={page}
							className={cn(
								'flex items-center justify-center w-6 h-6 opacity-100 rounded-full hover:cursor-pointer hover:opacity-90',
								page === currentPage
									? 'text-gray1000 bg-dark500'
									: 'text-dark500 bg-transparent'
							)}
							onClick={() => {
								setPage(page)
							}}
						>
							<div className="font-[Inter] not-italic font-semibold text-xs leading-4">
								{page}
							</div>
						</div>
					)
				})}
				{!pageArray.includes(pageCount) && (
					<>
						<div className='flex items-center justify-center w-6 h-6 rounded-full text-dark500 bg-transparent pointer-events-none opacity-100'>
							<div className="font-[Inter] not-italic font-semibold text-xs leading-4">
								...
							</div>
						</div>
						<div
							className={cn(
								'flex items-center justify-center w-6 h-6 opacity-100 rounded-full hover:cursor-pointer hover:opacity-90',
								currentPage === pageCount
									? 'text-gray1000 bg-dark500'
									: 'text-dark500 bg-transparent'
							)}
							onClick={() => {
								setPage(pageCount)
							}}
						>
							<div className="font-[Inter] not-italic font-semibold text-xs leading-4">
								{pageCount}
							</div>
						</div>
					</>
				)}
				<Button
					className={paginationButtonClass}
					disabled={pageCount === currentPage}
					variant='dark'
					onClick={() => setPage(prev => Math.min(prev + 1, pageCount))}
				>
					<ChevronRightSmallIcon />
				</Button>
			</div>
		</div>
	)
}

Pagination.defaultProps = {
	pageCount: 1,
}

export default Pagination
