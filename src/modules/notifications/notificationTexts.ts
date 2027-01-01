import {
	LOAN_NOTIFICATION_TYPE,
	NotificationType,
	TRADE_NOTIFICATION_TYPE,
} from './notificationsService'

interface NotificationText {
	message: string
	/** What the user can do about it. */
	action: string
}

export const TEXT_BY_NOTIFICATION_TYPE: Record<
	NotificationType,
	NotificationText
> = {
	[TRADE_NOTIFICATION_TYPE.NewCounterTrade]: {
		message: 'You received an offer on your trade',
		action: 'Reply to offer to make the deal',
	},
	[TRADE_NOTIFICATION_TYPE.CounterTradeReview]: {
		message: 'Your offer is in review',
		action: 'Check your offer',
	},
	[TRADE_NOTIFICATION_TYPE.CounterTradeAccepted]: {
		message: 'Your offer has been accepted',
		action: 'Withdraw your trade',
	},
	[TRADE_NOTIFICATION_TYPE.OtherCounterTradeAccepted]: {
		message: 'Another offer has been accepted',
		action: 'Check your offer',
	},
	[TRADE_NOTIFICATION_TYPE.TradeCancelled]: {
		message: 'This trade has been cancelled',
		action: 'Withdraw your offers',
	},
	[TRADE_NOTIFICATION_TYPE.RefuseCounterTrade]: {
		message: 'Your counter has been refused',
		action: 'Check your offer',
	},
	[LOAN_NOTIFICATION_TYPE.LoanAccepted]: {
		message: 'Your loan has been accepted!',
		action: 'Check your loan offer',
	},
	[LOAN_NOTIFICATION_TYPE.LoanCancelled]: {
		message: 'Loan offer has been cancelled',
		action: 'Check your offer!',
	},
	[LOAN_NOTIFICATION_TYPE.NewOffer]: {
		message: 'You received an offer on your loan',
		action: 'Check your offer',
	},
	[LOAN_NOTIFICATION_TYPE.OfferAccepted]: {
		message: 'Your offer has been accepted',
		action: 'Check offer',
	},
	[LOAN_NOTIFICATION_TYPE.OtherOfferAccepted]: {
		message: 'Another offer was accepted',
		action: 'Check your offer',
	},
	[LOAN_NOTIFICATION_TYPE.RefuseOffer]: {
		message: 'Your offer has been refused',
		action: 'Withdraw your offer',
	},
}
