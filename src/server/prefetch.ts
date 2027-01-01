import { QueryClient } from '@tanstack/react-query'
import { PHASE_PRODUCTION_BUILD } from 'next/constants'

import { PaginatedQueryOptions } from 'hooks/query/paginatedQueryOptions'
import { verifiedCollectionsQueryOptions } from 'modules/collections/verifiedCollectionsQueryOptions'
import { loanKeys } from 'modules/loans/loanKeys'
import { raffleKeys } from 'modules/raffles/raffleKeys'
import { tradeKeys } from 'modules/trades/tradeKeys'
import { noop } from 'utils/js/noop'
import { getLoan, getRaffle, getTrade, SERVER_VISITOR } from './listings'

const { networkName } = SERVER_VISITOR

/*
 * What `PrefetchedQueries` loads for a page. A single listing is set instead of fetched
 * with its own query, because that would make the backend re-index it from chain.
 */

/**
 * First page of listings, and the collections to mark as verified.
 *
 * When the backend fails while a page is rebuilt in the background, this fails too: Next.js
 * then keeps serving the last good page. A deployment has no earlier page, so there the
 * browser loads the listings instead.
 */
export const prefetchListings =
	<Listing>(queryOptions: PaginatedQueryOptions<Listing>) =>
	async (queryClient: QueryClient) => {
		const requests = Promise.all([
			queryClient.fetchInfiniteQuery(queryOptions),
			queryClient.prefetchQuery(verifiedCollectionsQueryOptions(networkName)),
		])

		if (process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD) {
			await requests.catch(noop)
			return
		}

		await requests
	}

export const prefetchTrade =
	(tradeId: string) => async (queryClient: QueryClient) =>
		queryClient.setQueryData(
			tradeKeys.detail(networkName, tradeId),
			await getTrade(tradeId),
		)

export const prefetchLoan =
	(loanId: string, borrower: string) => async (queryClient: QueryClient) =>
		queryClient.setQueryData(
			loanKeys.detail(networkName, loanId, borrower),
			await getLoan(loanId, borrower),
		)

export const prefetchRaffle =
	(raffleId: string) => async (queryClient: QueryClient) =>
		queryClient.setQueryData(
			raffleKeys.detail(networkName, raffleId),
			await getRaffle(raffleId),
		)
