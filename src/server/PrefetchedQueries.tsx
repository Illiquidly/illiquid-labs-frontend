import {
	dehydrate,
	HydrationBoundary,
	QueryClient,
} from '@tanstack/react-query'
import { ReactNode } from 'react'

import { createQueryClient } from 'utils/query/queryClient'

interface Props {
	/** Loads or sets the data the page starts with. */
	prefetch: (queryClient: QueryClient) => Promise<unknown>
	children: ReactNode
}

/** Renders a page with data already loaded. Whatever fails to load is fetched by the browser instead. */
export const PrefetchedQueries = async ({ prefetch, children }: Props) => {
	const queryClient = createQueryClient()
	await prefetch(queryClient)

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			{children}
		</HydrationBoundary>
	)
}
