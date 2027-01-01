import { useQuery } from '@tanstack/react-query'

import { useNetworkName } from 'modules/wallet/useWallet'
import { loanQueryOptions } from './loanQueryOptions'

export const useLoanDetail = (
	loanId: string,
	borrower: string,
	refetchInterval?: number,
) =>
	useQuery({
		...loanQueryOptions(useNetworkName(), loanId, borrower),
		refetchInterval,
	})
