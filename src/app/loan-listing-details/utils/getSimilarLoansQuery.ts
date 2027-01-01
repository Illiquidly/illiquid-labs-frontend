import { SIMILAR_LISTINGS_PAGINATION } from 'modules/listings/constants'
import { SimilarListingsRequest } from 'modules/listings/details/useSimilarListings'
import { LOAN_STATE, LoansService } from 'modules/loans/api/loansService'
import { loanKeys } from 'modules/loans/loanKeys'

/**
 * Open loans of other borrowers, without the one being viewed. That one is named by its
 * database id, not by its `loanId` on chain.
 */
export const getSimilarLoansQuery = (
	id: number,
	{ networkName, myAddress, search }: SimilarListingsRequest,
) => ({
	queryKey: loanKeys.similar({ networkName, search, myAddress, id }),
	queryFn: () =>
		LoansService.getAllLoans(
			networkName,
			{
				myAddress,
				search,
				states: [LOAN_STATE.Published],
				excludeMyLoans: true,
				excludeLoans: [id],
			},
			SIMILAR_LISTINGS_PAGINATION,
		),
})
