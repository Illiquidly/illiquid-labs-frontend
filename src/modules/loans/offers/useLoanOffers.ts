import { paginatedQueryOptions } from 'hooks/query/paginatedQueryOptions'
import { usePaginatedQuery } from 'hooks/query/usePaginatedQuery'
import { LoanOffersService } from 'modules/loans/api/loanOffersService'
import { Loan } from 'modules/loans/api/loansService'
import { loanKeys } from 'modules/loans/loanKeys'
import { useNetworkName } from 'modules/wallet/useWallet'

const PAGE_SIZE = 20

/** Offers made on a loan, page by page. */
export const useLoanOffers = ({ loanId, borrower }: Loan) => {
	const networkName = useNetworkName()

	return usePaginatedQuery(
		paginatedQueryOptions({
			queryKey: loanKeys.offers(networkName, loanId, borrower),
			queryFn: page =>
				LoanOffersService.getAllLoanOffers(
					networkName,
					{ loanIds: [`${loanId}`], borrowers: [borrower] },
					{ limit: PAGE_SIZE, page },
				),
		}),
	)
}
