export const TRADE_LISTINGS = '/trade-listings'
export const TRADE_LISTING_DETAILS = '/trade-listing-details'
export const TRADE_CREATE_LISTING = '/trade'
export const TRADE_CREATE_COUNTER_LISTING = '/trade-counter'
export const SEND = '/send'
export const SEND_TRANSACTIONS = '/send-transactions'

export const RAFFLE_LISTINGS = '/raffle-listings'
export const RAFFLE_LISTING_DETAILS = '/raffle-listing-details'
export const RAFFLE_CREATE_LISTING = '/raffle'

export const LOAN_LISTINGS = '/loan-listings'
export const LOAN_LISTING_DETAILS = '/loan-listing-details'
export const LOAN_CREATE_LISTING = '/loan'
export const LOAN_OFFER = '/loan-offer'
export const DASHBOARD = '/dashboard'
export const DASHBOARD_NOTIFICATIONS = '/dashboard-notifications'

// In public/
export const SENDER_CSV_TEMPLATE = '/nfts-csv-template.csv'

// EXTERNAL LINKS
export const GITBOOK =
	'https://illiquidlabs.gitbook.io/litepaper/illiquid-labs-litepaper/introduction'
export const AUDIT =
	'https://illiquidlabs.gitbook.io/illiquid-labs/about-us/security'
export const MIGRATION = 'https://migrate.illiquidlabs.io/migrate'
// SOCIALS
export const DISCORD = 'https://discord.com/invite/K4P5AKugpg'
export const TWITTER = 'https://twitter.com/illiquid_labs'

export const getTradeUrl = (tradeId: string | number) =>
	`${TRADE_LISTING_DETAILS}?tradeId=${tradeId}`
export const getTradeCounterUrl = (tradeId: string | number) =>
	`${TRADE_CREATE_COUNTER_LISTING}?tradeId=${tradeId}`
/** Loan ids are only unique per borrower, so links need both. */
export const getLoanUrl = (loanId: string | number, borrower: string) =>
	`${LOAN_LISTING_DETAILS}?loanId=${loanId}&borrower=${borrower}`
export const getLoanOfferUrl = (loanId: string | number, borrower: string) =>
	`${LOAN_OFFER}?loanId=${loanId}&borrower=${borrower}`
export const getRaffleUrl = (raffleId: string | number) =>
	`${RAFFLE_LISTING_DETAILS}?raffleId=${raffleId}`
