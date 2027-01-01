import { cn } from 'utils/cn'
import { Button } from './button/Button'

interface Props {
	/** Paginated list the button belongs to, as `usePaginatedQuery` returns it. */
	list: {
		items: unknown[]
		hasNextPage: boolean
		isFetchingNextPage: boolean
		loadMore: () => void
	}
	className?: string
}

/** "Show more" under a paginated list. Hidden while the list is empty. */
export const LoadMoreButton = ({ list, className }: Props) => {
	if (!list.items.length) {
		return null
	}

	return (
		<div className={cn('flex w-full', className)}>
			<Button
				fullWidth
				variant='dark'
				disabled={!list.hasNextPage || list.isFetchingNextPage}
				onClick={list.loadMore}
			>
				Show more
			</Button>
		</div>
	)
}
