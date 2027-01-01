import { paginatedQueryOptions } from 'hooks/query/paginatedQueryOptions'
import { LISTINGS_PAGE_SIZE } from 'modules/listings/constants'
import {
	getSelectedStates,
	getSelectedValues,
	getStatusOptions,
} from 'modules/listings/filters'
import { ListingsParams, ListingsSelection } from 'modules/listings/types'
import { LoansService } from 'modules/loans/api/loansService'
import { loanKeys } from 'modules/loans/loanKeys'
import { LOAN_STATES_BY_STATUS } from 'modules/loans/loanListingStates'

export const LOAN_LISTINGS_TYPE = {
	ALL_LISTINGS: '0',
	MY_LISTINGS: '1',
	FUNDED_BY_ME: '2',
} as const

type LOAN_LISTINGS_TYPE =
	(typeof LOAN_LISTINGS_TYPE)[keyof typeof LOAN_LISTINGS_TYPE]

type LoanFlag = 'isCounteredByMe' | 'isFavorite'

/** What the page shows before the visitor changes anything. */
export const DEFAULT_LOAN_LISTINGS: ListingsSelection<
	LOAN_LISTINGS_TYPE,
	LoanFlag
> = {
	listingsType: LOAN_LISTINGS_TYPE.ALL_LISTINGS,
	filters: {
		statuses: getStatusOptions(LOAN_STATES_BY_STATUS, ['Active']),
		collections: [],
		lookingForCollections: [],
		flags: { isCounteredByMe: false, isFavorite: false },
	},
	search: '',
}

/** Loan listings for the given tab and filters. Shared by the page and its server prefetch. */
export const loanListingsQueryOptions = (
	params: ListingsParams<LOAN_LISTINGS_TYPE, LoanFlag>,
) => {
	const { networkName, myAddress, listingsType, filters, search } = params
	const { statuses, collections, flags } = filters
	const isMyListings = listingsType === LOAN_LISTINGS_TYPE.MY_LISTINGS

	return paginatedQueryOptions({
		queryKey: loanKeys.listings(params),
		queryFn: page =>
			LoansService.getAllLoans(
				networkName,
				{
					search,
					myAddress,
					borrowers: isMyListings ? [myAddress] : undefined,
					states: getSelectedStates(LOAN_STATES_BY_STATUS, statuses),
					collections: getSelectedValues(collections),
					favoritesOf: flags.isFavorite ? myAddress : undefined,
					fundedByMe: listingsType === LOAN_LISTINGS_TYPE.FUNDED_BY_ME,
					offeredBy: flags.isCounteredByMe ? [myAddress] : undefined,
				},
				{ page, limit: LISTINGS_PAGE_SIZE },
			),
	})
}
