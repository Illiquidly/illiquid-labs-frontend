/** Offers the user received, or offers the user made. The values are in the URL. */
export const ACTIVITY_TYPE = {
	INCOMING: 'incoming',
	OUTGOING: 'outgoing',
} as const

export type ACTIVITY_TYPE = (typeof ACTIVITY_TYPE)[keyof typeof ACTIVITY_TYPE]

/** Kinds of listings on the dashboard. The values are in the URL. */
export const FEATURE_TYPE = {
	TRADE: 'trade',
	RAFFLE: 'raffle',
	LOAN: 'loan',
} as const

export type FEATURE_TYPE = (typeof FEATURE_TYPE)[keyof typeof FEATURE_TYPE]

export const OFFERS_PAGE_SIZE = 3

/** Places the attributes at the bottom of an offer card, in a block of the same height. */
export const ATTRIBUTES_CLASS = 'mb-3 mt-auto min-h-[130px]'
