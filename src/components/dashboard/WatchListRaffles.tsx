import WatchListRaffleAsset from 'assets/images/WatchListRaffleAsset'
import * as ROUTES from 'constants/routes'
import React from 'react'
import WatchListEmptyState from './WatchListEmptyState'

function WatchListRaffles() {
	return (
		<WatchListEmptyState
			listingsHref={ROUTES.RAFFLE_LISTINGS}
			asset={<WatchListRaffleAsset />}
		/>
	)
}

export default WatchListRaffles
