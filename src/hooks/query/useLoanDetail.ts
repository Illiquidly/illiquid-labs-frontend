import { useQuery } from '@tanstack/react-query'
import { LOAN } from 'constants/useQueryKeys'
import { LoansService } from 'services/api/loansService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

type UseLoanDetailOptions = {
	refetchInterval?: number
}

/** Loads a single loan listing by id and borrower. */
export default function useLoanDetail(
	loanId?: string | string[],
	borrower?: string | string[],
	options: UseLoanDetailOptions = {},
) {
	const networkName = getNetworkName()

	return useQuery({
		queryKey: [LOAN, loanId, networkName],
		queryFn: async () =>
			LoansService.getLoan(networkName, loanId as string, borrower as string),
		retry: true,
		...options,
	})
}
