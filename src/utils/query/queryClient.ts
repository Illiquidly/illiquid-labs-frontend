import { QueryClient } from '@tanstack/react-query'

import { HttpError } from 'utils/http/httpClient'

/** Long enough to reuse data between pages, short enough that listings stay current. */
const STALE_TIME_MS = 20 * 1000

/** The backend has short outages, so reads keep retrying until the request itself is wrong. */
const shouldRetry = (_failureCount: number, error: Error) => {
	const status = error instanceof HttpError ? error.response.status : undefined
	const isClientError = status !== undefined && status >= 400 && status < 500

	return !isClientError
}

const isServer = typeof window === 'undefined'

export const createQueryClient = () =>
	new QueryClient({
		defaultOptions: {
			queries: {
				staleTime: STALE_TIME_MS,
				// A failed read on the server is left to the browser, so the page isn't held up.
				retry: isServer ? false : shouldRetry,
				refetchOnWindowFocus: false,
				refetchOnReconnect: false,
			},
		},
	})
