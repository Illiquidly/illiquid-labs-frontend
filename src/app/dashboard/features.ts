import { StaticImageData } from 'next/image'
import { ComponentType } from 'react'

import watchListLoansImage from 'assets/images/watch-list-loans.webp'
import watchListRafflesImage from 'assets/images/watch-list-raffles.webp'
import watchListTradesImage from 'assets/images/watch-list-trades.webp'
import {
	LOAN_LISTINGS,
	RAFFLE_LISTINGS,
	TRADE_LISTINGS,
} from 'constants/routes'
import { Loan } from 'modules/loans/api/loansService'
import { LOAN_STATES_BY_STATUS } from 'modules/loans/loanListingStates'
import { Raffle } from 'modules/raffles/api/rafflesService'
import { RAFFLE_STATES_BY_STATUS } from 'modules/raffles/raffleListingStates'
import { Trade } from 'modules/trades/api/tradesService'
import { TRADE_STATES_BY_STATUS } from 'modules/trades/tradeListingStates'
import { ACTIVITY_TYPE, FEATURE_TYPE } from './constants'
import { LoanOfferCard } from './LoanOfferCard'
import {
	getLoansWithOffersQuery,
	getRafflesWithParticipantsQuery,
	getTradesWithOffersQuery,
} from './offersQueries'
import { RaffleOfferCard } from './RaffleOfferCard'
import { TradeOfferCard } from './TradeOfferCard'
import { OffersSource } from './useOffers'

interface TabOption<Value extends string> {
	value: Value
	label: string
}

export interface ListingByFeature {
	[FEATURE_TYPE.TRADE]: Trade
	[FEATURE_TYPE.RAFFLE]: Raffle
	[FEATURE_TYPE.LOAN]: Loan
}

export interface Feature<Listing> extends OffersSource<Listing> {
	title: string
	listingsHref: string
	/** Label of the link to the listings. */
	exploreLabel: string
	/** Tells users without any offers how to get one. */
	noOffersHint: string
	picture: StaticImageData
	activityTabs: TabOption<ACTIVITY_TYPE>[]
	Card: ComponentType<{ listing: Listing }>
}

export const FEATURE_TABS: TabOption<FEATURE_TYPE>[] = [
	{ value: FEATURE_TYPE.TRADE, label: 'Trades' },
	{ value: FEATURE_TYPE.RAFFLE, label: 'Raffles' },
	{ value: FEATURE_TYPE.LOAN, label: 'Loans' },
]

const OFFER_ACTIVITY_TABS = [
	{ value: ACTIVITY_TYPE.INCOMING, label: 'Incoming Offers' },
	{ value: ACTIVITY_TYPE.OUTGOING, label: 'Outgoing Offers' },
]

const RAFFLE_ACTIVITY_TABS = [
	{ value: ACTIVITY_TYPE.INCOMING, label: 'Selling Raffles' },
	{ value: ACTIVITY_TYPE.OUTGOING, label: 'Participating Raffles' },
]

export const FEATURE_BY_TYPE: {
	[Type in FEATURE_TYPE]: Feature<ListingByFeature[Type]>
} = {
	[FEATURE_TYPE.TRADE]: {
		title: 'Trades',
		listingsHref: TRADE_LISTINGS,
		exploreLabel: 'Explore Trade Listings',
		noOffersHint: 'Make an offer on a trade for it to appear here.',
		picture: watchListTradesImage,
		activityTabs: OFFER_ACTIVITY_TABS,
		statesByStatus: TRADE_STATES_BY_STATUS,
		getQuery: getTradesWithOffersQuery,
		Card: TradeOfferCard,
	},
	[FEATURE_TYPE.RAFFLE]: {
		title: 'Raffles',
		listingsHref: RAFFLE_LISTINGS,
		exploreLabel: 'Explore Raffle Listings',
		noOffersHint: 'Make an offer on a raffle for it to appear here.',
		picture: watchListRafflesImage,
		activityTabs: RAFFLE_ACTIVITY_TABS,
		statesByStatus: RAFFLE_STATES_BY_STATUS,
		getQuery: getRafflesWithParticipantsQuery,
		Card: RaffleOfferCard,
	},
	[FEATURE_TYPE.LOAN]: {
		title: 'Loans',
		listingsHref: LOAN_LISTINGS,
		exploreLabel: 'Explore Loan Listings',
		noOffersHint: 'Make an offer on a loan for it to appear here.',
		picture: watchListLoansImage,
		activityTabs: OFFER_ACTIVITY_TABS,
		statesByStatus: LOAN_STATES_BY_STATUS,
		getQuery: getLoansWithOffersQuery,
		Card: LoanOfferCard,
	},
}
