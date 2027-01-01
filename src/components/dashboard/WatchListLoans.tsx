import WatchListLoansAsset from 'assets/images/WatchListLoansAsset'
import * as ROUTES from 'constants/routes'
import React from 'react'
import WatchListEmptyState from './WatchListEmptyState'

function WatchListLoans() {
	return (
		<WatchListEmptyState
			listingsHref={ROUTES.LOAN_LISTINGS}
			asset={<WatchListLoansAsset />}
		/>
	)
}

export default WatchListLoans
