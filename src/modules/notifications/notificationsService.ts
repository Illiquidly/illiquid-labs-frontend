import { NFT } from 'modules/nfts/types'
import { APIGetAllResponse, APIPagination, NetworkName } from 'types/common'
import { buildCrudQuery } from 'utils/api/crudQuery'
import { apiClient } from 'utils/http/clients'

export const READ_STATUS = {
	UNREAD: 'unread',
	READ: 'read',
} as const

export type READ_STATUS = (typeof READ_STATUS)[keyof typeof READ_STATUS]

export const TRADE_NOTIFICATION_TYPE = {
	NewCounterTrade: 'new_counter_trade',
	CounterTradeReview: 'counter_trade_review',
	CounterTradeAccepted: 'counter_trade_accepted',
	OtherCounterTradeAccepted: 'other_counter_trade_accepted',
	TradeCancelled: 'trade_cancelled',
	RefuseCounterTrade: 'counter_trade_refused',
} as const

export type TRADE_NOTIFICATION_TYPE =
	(typeof TRADE_NOTIFICATION_TYPE)[keyof typeof TRADE_NOTIFICATION_TYPE]

export const LOAN_NOTIFICATION_TYPE = {
	NewOffer: 'new_offer',
	OfferAccepted: 'offer_accepted',
	LoanAccepted: 'loan_accepted',
	OtherOfferAccepted: 'other_offer_accepted',
	LoanCancelled: 'loan_cancelled',
	RefuseOffer: 'offer_refused',
} as const

export type LOAN_NOTIFICATION_TYPE =
	(typeof LOAN_NOTIFICATION_TYPE)[keyof typeof LOAN_NOTIFICATION_TYPE]

/** What notifications about trades and loans have in common. */
export interface ListingNotification<Type = NotificationType> {
	id: number
	network: NetworkName
	time: string
	user: string
	status: READ_STATUS
	notificationType: Type
	notificationPreview?: { cw721Coin?: NFT }
}

export type NotificationType = TRADE_NOTIFICATION_TYPE | LOAN_NOTIFICATION_TYPE

export interface TradeNotification extends ListingNotification<TRADE_NOTIFICATION_TYPE> {
	tradeId: number
	counterTradeId: number
}

export interface LoanNotification extends ListingNotification<LOAN_NOTIFICATION_TYPE> {
	loanId: number
	borrower: string
	counterLoanId: number
}

/** One user's notifications, newest first. */
const getNotifications =
	<T extends ListingNotification>(
		endpoint: 'trade-notifications' | 'loan-notifications',
	) =>
	async (network: string, user: string, { page, limit }: APIPagination) => {
		const query = buildCrudQuery({
			filters: { network, user },
			limit,
			page,
			sort: { field: 'id', order: 'DESC' },
		})

		return apiClient.get<APIGetAllResponse<T>>(`${endpoint}?${query}`)
	}

export const NotificationsService = {
	getTradeNotifications: getNotifications<TradeNotification>(
		'trade-notifications',
	),
	getLoanNotifications: getNotifications<LoanNotification>('loan-notifications'),
}
