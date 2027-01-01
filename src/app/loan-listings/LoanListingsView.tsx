'use client'

import { getStatusOptions } from 'modules/listings/filters'
import { ListingsPage } from 'modules/listings/page/ListingsPage'
import { LoanCard } from 'modules/loans/LoanCard'
import { LOAN_STATES_BY_STATUS } from 'modules/loans/loanListingStates'
import {
	DEFAULT_LOAN_LISTINGS,
	LOAN_LISTINGS_TYPE,
	loanListingsQueryOptions,
} from './loanListings'

const TABS = [
	{ value: LOAN_LISTINGS_TYPE.ALL_LISTINGS, label: 'All Loans' },
	{ value: LOAN_LISTINGS_TYPE.MY_LISTINGS, label: 'My Loans' },
	{ value: LOAN_LISTINGS_TYPE.FUNDED_BY_ME, label: 'Funded by me' },
]

const STATUS_OPTIONS = getStatusOptions(LOAN_STATES_BY_STATUS)

const FLAG_OPTIONS = [
	{ flag: 'isCounteredByMe', label: 'Countered by me' },
	{ flag: 'isFavorite', label: 'My favorites' },
] as const

/** All loan listings, with the connected wallet's own behind a tab. */
export const LoanListingsView = () => (
	<ListingsPage
		tabs={TABS}
		statusOptions={STATUS_OPTIONS}
		flagOptions={FLAG_OPTIONS}
		defaultSelection={DEFAULT_LOAN_LISTINGS}
		getQueryOptions={loanListingsQueryOptions}
		Card={LoanCard}
	/>
)
