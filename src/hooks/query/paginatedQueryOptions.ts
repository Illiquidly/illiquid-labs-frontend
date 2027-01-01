import { infiniteQueryOptions, type QueryKey } from '@tanstack/react-query'

import { APIGetAllResponse } from 'types/common'

interface PaginatedQuery<T> {
	queryKey: QueryKey
	queryFn: (page: number) => Promise<APIGetAllResponse<T>>
	enabled?: boolean
}

/** Infinite query options for the paginated list endpoints. Shared with server prefetching. */
export const paginatedQueryOptions = <T>({
	queryKey,
	queryFn,
	enabled,
}: PaginatedQuery<T>) =>
	infiniteQueryOptions({
		queryKey,
		queryFn: ({ pageParam }) => queryFn(pageParam),
		initialPageParam: 1,
		getNextPageParam: ({ page, pageCount }) =>
			page < pageCount ? page + 1 : undefined,
		enabled,
	})

export type PaginatedQueryOptions<T> = ReturnType<
	typeof paginatedQueryOptions<T>
>
