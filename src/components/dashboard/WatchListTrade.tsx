import WatchListTradeAsset from 'assets/images/WatchListTradeAsset'
import * as ROUTES from 'constants/routes'
import React from 'react'
import WatchListEmptyState from './WatchListEmptyState'

function WatchListTrade() {
	return (
		<WatchListEmptyState
			listingsHref={ROUTES.TRADE_LISTINGS}
			asset={<WatchListTradeAsset />}
		/>
	)
}

export default WatchListTrade
