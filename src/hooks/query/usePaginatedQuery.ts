import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query'

import { PaginatedQueryOptions } from './paginatedQueryOptions'

/**
 * Loads a paginated list and flattens the loaded pages into `items`. Until they arrive,
 * it shows what is cached under `placeholderKey`, if anything.
 */
export const usePaginatedQuery = <T extends { id: number }>(
	options: PaginatedQueryOptions<T>,
	placeholderKey?: PaginatedQueryOptions<T>['queryKey'],
) => {
	const queryClient = useQueryClient()
	const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
		useInfiniteQuery({
			...options,
			placeholderData: () =>
				placeholderKey && queryClient.getQueryData(placeholderKey),
		})

	return {
		items: data?.pages.flatMap(page => page.data) ?? [],
		isLoading,
		isFetchingNextPage,
		hasNextPage,
		loadMore: () => fetchNextPage(),
	}
}
