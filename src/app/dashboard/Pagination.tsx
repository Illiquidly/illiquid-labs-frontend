import { ReactNode } from 'react'

import { ChevronLeftSmallIcon } from 'assets/icons/24ptOutline/ChevronLeftSmallIcon'
import { ChevronRightSmallIcon } from 'assets/icons/24ptOutline/ChevronRightSmallIcon'
import { Button } from 'components/ui/button/Button'
import { cn } from 'utils/cn'

const ITEM_CLASS =
	'flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold leading-4'

/** Pages shown around the current one, relative to it. */
const NEARBY_OFFSETS = [-1, 0, 1, 2]

interface ArrowButtonProps {
	label: string
	isDisabled: boolean
	onClick: () => void
	children: ReactNode
}

const ArrowButton = ({
	label,
	isDisabled,
	onClick,
	children,
}: ArrowButtonProps) => (
	<Button
		aria-label={label}
		className='!h-[36px] !w-[36px] !p-0'
		disabled={isDisabled}
		variant='dark'
		onClick={onClick}
	>
		{children}
	</Button>
)

interface PageButtonProps {
	page: number
	currentPage: number
	onChange: (page: number) => void
}

const PageButton = ({ page, currentPage, onChange }: PageButtonProps) => (
	<button
		type='button'
		aria-current={page === currentPage ? 'page' : undefined}
		className={cn(
			ITEM_CLASS,
			'hover:cursor-pointer hover:opacity-90',
			page === currentPage ? 'bg-dark500 text-gray1000' : 'text-dark500',
		)}
		onClick={() => onChange(page)}
	>
		{page}
	</button>
)

const SkippedPages = () => (
	<div className={cn(ITEM_CLASS, 'text-dark500')}>...</div>
)

interface Props {
	currentPage: number
	pageCount?: number
	onChange: (page: number) => void
}

/** Page numbers around the current one, with the first and last always in reach. */
export const Pagination = ({ currentPage, pageCount = 1, onChange }: Props) => {
	const nearbyPages = NEARBY_OFFSETS.map(offset => currentPage + offset).filter(
		page => page > 0 && page <= pageCount,
	)

	return (
		<div className='flex h-9 items-center gap-2'>
			<ArrowButton
				label='Previous page'
				isDisabled={currentPage === 1}
				onClick={() => onChange(currentPage - 1)}
			>
				<ChevronLeftSmallIcon />
			</ArrowButton>
			{!nearbyPages.includes(1) && (
				<>
					<PageButton page={1} currentPage={currentPage} onChange={onChange} />
					<SkippedPages />
				</>
			)}
			{nearbyPages.map(page => (
				<PageButton
					key={page}
					page={page}
					currentPage={currentPage}
					onChange={onChange}
				/>
			))}
			{!nearbyPages.includes(pageCount) && (
				<>
					<SkippedPages />
					<PageButton
						page={pageCount}
						currentPage={currentPage}
						onChange={onChange}
					/>
				</>
			)}
			<ArrowButton
				label='Next page'
				isDisabled={currentPage >= pageCount}
				onClick={() => onChange(currentPage + 1)}
			>
				<ChevronRightSmallIcon />
			</ArrowButton>
		</div>
	)
}
