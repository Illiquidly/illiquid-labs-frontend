import { useCallback, useEffect, useState } from 'react'

type UseInfiniteDataArgs<T> = {
	data: T[]
	perPage: number
}

/** Pages a local array and exposes the next slice through `loadMore`. */
export default function useInfiniteData<T>({
	data,
	perPage,
}: UseInfiniteDataArgs<T>) {
	const [page, setPage] = useState(1)
	const [resultData, setResultData] = useState(() => data.slice(0, perPage))

	useEffect(() => {
		setPage(1)
		setResultData(data.slice(0, perPage))
	}, [perPage, data])

	const loadMore = useCallback(() => {
		setPage(previousPage => previousPage + 1)
		setResultData(previousResult => [
			...previousResult,
			...data.slice(page * perPage, page * perPage + perPage),
		])
	}, [page, data, perPage])

	return {
		data: resultData,
		loadMore,
		hasMore: resultData.length < data.length,
	}
}
