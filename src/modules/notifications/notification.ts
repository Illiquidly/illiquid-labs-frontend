import { getLoanUrl, getTradeUrl } from 'constants/routes'
import {
	ListingNotification,
	LoanNotification,
	NotificationType,
	READ_STATUS,
	TradeNotification,
} from './notificationsService'

type NotificationKind = 'trade' | 'loan'

export interface Notification {
	/** Trade and loan notifications have overlapping ids, so this includes the kind. */
	key: string
	kind: NotificationKind
	type: NotificationType
	href: string
	time: string
	imageUrl?: string[]
	isUnread: boolean
}

const toNotification = (
	kind: NotificationKind,
	href: string,
	{
		id,
		notificationType,
		notificationPreview,
		time,
		status,
	}: ListingNotification,
): Notification => ({
	key: `${kind}_${id}`,
	kind,
	type: notificationType,
	href,
	time,
	imageUrl: notificationPreview?.cw721Coin?.imageUrl,
	isUnread: status === READ_STATUS.UNREAD,
})

export const toTradeNotification = (notification: TradeNotification) =>
	toNotification('trade', getTradeUrl(notification.tradeId), notification)

export const toLoanNotification = (notification: LoanNotification) =>
	toNotification(
		'loan',
		getLoanUrl(notification.loanId, notification.borrower),
		notification,
	)

export const compareNewestFirst = (left: Notification, right: Notification) =>
	new Date(right.time).getTime() - new Date(left.time).getTime()
