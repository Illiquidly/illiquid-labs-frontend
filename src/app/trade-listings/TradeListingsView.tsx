'use client'

import { getStatusOptions } from 'modules/listings/filters'
import { ListingsPage } from 'modules/listings/page/ListingsPage'
import { TradeCard } from 'modules/trades/TradeCard'
import { TRADE_STATES_BY_STATUS } from 'modules/trades/tradeListingStates'
import {
	DEFAULT_TRADE_LISTINGS,
	TRADE_LISTINGS_TYPE,
	tradeListingsQueryOptions,
} from './tradeListings'

const TABS = [
	{ value: TRADE_LISTINGS_TYPE.ALL_LISTINGS, label: 'All Listings' },
	{ value: TRADE_LISTINGS_TYPE.MY_LISTINGS, label: 'My Listings' },
]

const STATUS_OPTIONS = getStatusOptions(TRADE_STATES_BY_STATUS)

const FLAG_OPTIONS = [
	{ flag: 'isFavorite', label: 'My favorites' },
	{ flag: 'isCounteredByMe', label: 'Countered by me' },
	{ flag: 'isLookingForLiquidAssets', label: 'Looking for liquid assets' },
] as const

/** All trade listings, with the connected wallet's own behind a tab. */
export const TradeListingsView = () => (
	<ListingsPage
		tabs={TABS}
		statusOptions={STATUS_OPTIONS}
		flagOptions={FLAG_OPTIONS}
		hasLookingFor
		defaultSelection={DEFAULT_TRADE_LISTINGS}
		getQueryOptions={tradeListingsQueryOptions}
		Card={TradeCard}
	/>
)
