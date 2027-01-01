import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'

export type PaginatedResponse<T> = {
	data: T[]
	page: number
	pageCount: number
}

type UsePaginatedListingsArgs<T> = {
	queryKey: unknown[]
	queryFn: (page: number) => Promise<PaginatedResponse<T>>
	enabled: boolean
	resetDeps: unknown[]
}

/** Accumulates paginated listing pages and resets when filters change. */
export default function usePaginatedListings<T>({
	queryKey,
	queryFn,
	enabled,
	resetDeps,
}: UsePaginatedListingsArgs<T>) {
	const [page, setPage] = useState(1)
	const [items, setItems] = useState<T[]>([])

	useEffect(() => {
		setItems([])
		setPage(1)
		// Filter identity is owned by the caller.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, resetDeps)

	const { data, isLoading } = useQuery({
		queryKey: [...queryKey, page],
		queryFn: async () => queryFn(page),
		enabled,
		retry: true,
	})

	useEffect(() => {
		if (!data) {
			return
		}

		setItems(previousItems => [...previousItems, ...data.data])
	}, [data])

	const loadMore = () => {
		setPage(previousPage => previousPage + 1)
	}

	const hasPageResults = Boolean(data?.data?.length)
	const isLastPage = data?.page === data?.pageCount
	const canLoadMore = hasPageResults && !isLoading

	return {
		items,
		setItems,
		pageData: data,
		isLoading,
		loadMore,
		canLoadMore,
		isLastPage,
	}
}
