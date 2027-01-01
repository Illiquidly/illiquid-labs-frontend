import { queryOptions } from '@tanstack/react-query'

import { NetworkName } from 'types/common'
import { LoansService } from './api/loansService'
import { loanKeys } from './loanKeys'

/** A single loan. Fetching it also makes the backend re-index the loan from chain. */
export const loanQueryOptions = (
	networkName: NetworkName,
	loanId: string,
	borrower: string,
) =>
	queryOptions({
		queryKey: loanKeys.detail(networkName, loanId, borrower),
		queryFn: () => LoansService.getLoan(networkName, loanId, borrower),
		enabled: Boolean(loanId && borrower),
		// Listings change on chain at any time, so server-rendered data is refreshed on mount.
		staleTime: 0,
	})
