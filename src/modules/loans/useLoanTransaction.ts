import { useQueryClient } from '@tanstack/react-query'

import { useTransaction } from 'modules/transactions/useTransaction'
import { useNetworkName } from 'modules/wallet/useWallet'
import { LoanOffersService } from './api/loanOffersService'
import { loanKeys } from './loanKeys'
import { loanQueryOptions } from './loanQueryOptions'

interface Target {
	loanId: string | number
	borrower: string
	/** Set when the transaction is about one of the offers on the loan. */
	globalOfferId?: string
}

/** Transactions that create or change a loan, or an offer on it. */
export const useLoanTransaction = () => {
	const queryClient = useQueryClient()
	const networkName = useNetworkName()

	return useTransaction<Target>({
		sync: ({ loanId, borrower, globalOfferId }) => [
			queryClient.fetchQuery({
				...loanQueryOptions(networkName, `${loanId}`, borrower),
				retry: false,
			}),
			...(globalOfferId === undefined
				? []
				: [LoanOffersService.getLoanOffer(networkName, globalOfferId)]),
		],
		invalidates: ({ loanId, borrower }) => [
			loanKeys.lists(),
			loanKeys.offers(networkName, loanId, borrower),
		],
	})
}
