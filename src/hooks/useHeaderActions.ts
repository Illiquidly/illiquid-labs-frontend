import { useQuery, useQueryClient } from '@tanstack/react-query'
import { HEADER_ACTIONS } from 'constants/useQueryKeys'
import { ReactNode, useEffect } from 'react'

/** Publishes the right-side header actions for the current page. */
export default function useHeaderActions(headerComponent: ReactNode = null) {
	const queryClient = useQueryClient()
	const { data } = useQuery({
		queryKey: [HEADER_ACTIONS],
		queryFn: () => headerComponent,
		initialData: headerComponent,
		staleTime: Infinity,
	})

	useEffect(() => {
		queryClient.setQueryData([HEADER_ACTIONS], headerComponent)
	}, [headerComponent, queryClient])

	return data
}
