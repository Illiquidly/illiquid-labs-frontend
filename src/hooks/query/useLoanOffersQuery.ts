import { isNil } from 'lodash'
import { LOAN_OFFERS } from 'constants/useQueryKeys'
import usePaginatedListings from 'hooks/query/usePaginatedListings'
import { LoanOffer, LoanOffersService } from 'services/api/loansOffersService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

const LOAN_OFFERS_PAGE_SIZE = 20

/** Accumulates loan-offer pages for a listing. */
export default function useLoanOffersQuery(
	loanId?: string | number,
	borrower?: string
) {
	const networkName = getNetworkName()

	return usePaginatedListings<LoanOffer>({
		queryKey: [LOAN_OFFERS, networkName, borrower, loanId],
		enabled: !isNil(loanId) && !isNil(borrower),
		resetDeps: [networkName, loanId, borrower],
		queryFn: page =>
			LoanOffersService.getAllLoanOffers(
				networkName ?? 'mainnet',
				{
					loanIds: [`${loanId}`],
					borrowers: [`${borrower}`],
				},
				{
					limit: LOAN_OFFERS_PAGE_SIZE,
					page,
				}
			),
	})
}
