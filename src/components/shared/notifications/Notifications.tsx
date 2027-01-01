import { useQuery } from '@tanstack/react-query'
import TradeIcon from 'assets/icons/mixed/components/TradeIcon'
import useAddress from 'hooks/useAddress'
import { useRouter } from 'next/router'
import React from 'react'
import {
	READ_STATUS,
	TradeNotificationsService,
	TRADE_NOTIFICATION_TYPE,
} from 'services/api/tradeNotificationsService'
import * as ROUTES from 'constants/routes'
import {
	LoanNotificationsService,
	LOAN_NOTIFICATION_TYPE,
} from 'services/api/loanNotificationsService'
import { WalletIcon } from 'assets/icons/mixed'
import { getNetworkName } from 'utils/blockchain/terraUtils'
import NotificationCard from '../notifications-card/NotificationCard'
import { fromNow } from 'utils/js/date'

interface NotificationsProps {
	fullWidth?: boolean
}
function Notifications({ fullWidth = false }: NotificationsProps) {
	const networkName = getNetworkName()
	const myAddress = useAddress()
	const router = useRouter()

	const { data: tradeNotifications } = useQuery({
		queryKey: [TRADE_NOTIFICATION_TYPE, myAddress],
		queryFn: async () =>
			TradeNotificationsService.getTradeNotifications(
				networkName,
				{
					user: myAddress,
				},
				{
					page: 1,
					limit: 30,
				},
			),
		enabled: !!myAddress,
		retry: true,
	})

	const { data: loanNotifications } = useQuery({
		queryKey: [LOAN_NOTIFICATION_TYPE, myAddress],
		queryFn: async () =>
			LoanNotificationsService.getLoanNotifications(
				networkName,
				{
					user: myAddress,
				},
				{
					page: 1,
					limit: 30,
				},
			),
		enabled: !!myAddress,
		retry: true,
	})

	const getNotificationMessageFromType = (
		type: TRADE_NOTIFICATION_TYPE | LOAN_NOTIFICATION_TYPE,
	) => {
		const messages = {
			[TRADE_NOTIFICATION_TYPE.NewCounterTrade]:
				'You received an offer on your trade',
			[TRADE_NOTIFICATION_TYPE.CounterTradeReview]: 'Your offer is in review',
			[TRADE_NOTIFICATION_TYPE.CounterTradeAccepted]:
				'Your offer has been accepted',
			[TRADE_NOTIFICATION_TYPE.OtherCounterTradeAccepted]:
				'Other offer was has been accepted',
			[TRADE_NOTIFICATION_TYPE.TradeCancelled]: 'This trade has been cancelled',
			[TRADE_NOTIFICATION_TYPE.RefuseCounterTrade]:
				'Your counter has been refused',
			[LOAN_NOTIFICATION_TYPE.LoanAccepted]: 'Your loan has been accepted!',
			[LOAN_NOTIFICATION_TYPE.LoanCancelled]: 'Loan offer has been cancelled',
			[LOAN_NOTIFICATION_TYPE.NewOffer]: 'You received an offer on your loan',
			[LOAN_NOTIFICATION_TYPE.OfferAccepted]: 'Your offer has been accepted',
			[LOAN_NOTIFICATION_TYPE.OtherOfferAccepted]: 'Other offer was accepted',
			[LOAN_NOTIFICATION_TYPE.RefuseOffer]: 'Your offer has been refused',
		}

		const actionMessages = {
			[TRADE_NOTIFICATION_TYPE.NewCounterTrade]: 'Reply to offer to make the deal',
			[TRADE_NOTIFICATION_TYPE.CounterTradeReview]: 'Check your offer',
			[TRADE_NOTIFICATION_TYPE.CounterTradeAccepted]: 'Withdraw your trade',
			[TRADE_NOTIFICATION_TYPE.OtherCounterTradeAccepted]: 'Check your offer',
			[TRADE_NOTIFICATION_TYPE.TradeCancelled]: 'Withdraw your offers',
			[TRADE_NOTIFICATION_TYPE.RefuseCounterTrade]: 'Check your offer',
			[LOAN_NOTIFICATION_TYPE.LoanAccepted]: 'Check your loan offer',
			[LOAN_NOTIFICATION_TYPE.LoanCancelled]: 'Check your offer!',
			[LOAN_NOTIFICATION_TYPE.NewOffer]: 'Check your offer',
			[LOAN_NOTIFICATION_TYPE.OfferAccepted]: 'Check offer',
			[LOAN_NOTIFICATION_TYPE.OtherOfferAccepted]: 'Check your offer',
			[LOAN_NOTIFICATION_TYPE.RefuseOffer]: 'Withdraw your offer',
		}

		return {
			message: messages[type] ?? '',
			actionMessage: actionMessages[type] ?? '',
		}
	}

	const unreadNotifications = [
		...(tradeNotifications?.data ?? [])
			.filter(x => x.status === READ_STATUS.UNREAD)
			.map(
				({ id, tradeId, notificationPreview, notificationType, time, status }) => {
					const { message, actionMessage } =
						getNotificationMessageFromType(notificationType)
					return {
						id,
						data: { tradeId: String(tradeId), time, loanId: '', borrower: '' },
						timeDescription: fromNow(time),
						status,
						message,
						actionMessage,
						imageUrl: notificationPreview?.cw721Coin?.imageUrl ?? [],
						typeBadge: {
							icon: <TradeIcon width='15px' height='17px' color='#fff' />,
							background: 'linear-gradient(135deg, #61EA77 0%, #22BB28 100%)',
						},
					}
				},
			),
		...(loanNotifications?.data ?? [])
			.filter(x => x.status === READ_STATUS.UNREAD)
			.map(
				({
					id,
					loanId,
					borrower,
					notificationPreview,
					notificationType,
					time,
					status,
				}) => {
					const { message, actionMessage } =
						getNotificationMessageFromType(notificationType)
					return {
						id,
						data: { tradeId: '', loanId: String(loanId), borrower, time },
						timeDescription: fromNow(time),
						status,
						message,
						actionMessage,
						imageUrl: notificationPreview?.cw721Coin?.imageUrl ?? [],
						typeBadge: {
							icon: <WalletIcon width='15px' height='17px' color='#fff' />,
							background: 'linear-gradient(135deg, #61EA77 0%, #22BB28 100%)',
						},
					}
				},
			),
	].sort(
		(a, b) =>
			new Date(b.data?.time ?? 0).getTime() -
			new Date(a?.data?.time ?? 0).getTime(),
	)

	const readNotifications = [
		...(tradeNotifications?.data ?? [])
			.filter(x => x.status === READ_STATUS.READ)
			.map(
				({ id, tradeId, notificationPreview, notificationType, time, status }) => {
					const { message, actionMessage } =
						getNotificationMessageFromType(notificationType)
					return {
						id,
						data: { tradeId: String(tradeId), time, loanId: '', borrower: '' },
						timeDescription: fromNow(time),
						status,
						message,
						actionMessage,
						imageUrl: notificationPreview?.cw721Coin?.imageUrl ?? [],
						typeBadge: {
							icon: <TradeIcon width='15px' height='17px' color='#fff' />,
							background: 'linear-gradient(135deg, #61EA77 0%, #22BB28 100%)',
						},
					}
				},
			),
		...(loanNotifications?.data ?? [])
			.filter(x => x.status === READ_STATUS.READ)
			.map(
				({
					id,
					loanId,
					borrower,
					notificationPreview,
					notificationType,
					time,
					status,
				}) => {
					const { message, actionMessage } =
						getNotificationMessageFromType(notificationType)
					return {
						id,
						data: { tradeId: '', loanId: String(loanId), borrower, time },
						timeDescription: fromNow(time),
						status,
						message,
						actionMessage,
						imageUrl: notificationPreview?.cw721Coin?.imageUrl ?? [],
						typeBadge: {
							icon: <WalletIcon width='15px' height='17px' color='#fff' />,
							background: 'linear-gradient(135deg, #61EA77 0%, #22BB28 100%)',
						},
					}
				},
			),
	].sort(
		(a, b) =>
			new Date(b.data?.time ?? 0).getTime() -
			new Date(a?.data?.time ?? 0).getTime(),
	)

	return (
		<NotificationCard
			fullWidth={fullWidth}
			onNotificationClick={({ tradeId, loanId, borrower }) => {
				if (borrower && loanId) {
					return router.push(
						`${ROUTES.LOAN_LISTING_DETAILS}?loanId=${loanId}&borrower=${borrower}`,
					)
				}
				if (tradeId) {
					return router.push(`${ROUTES.TRADE_LISTING_DETAILS}?tradeId=${tradeId}`)
				}

				return null
			}}
			title={'Notifications'}
			newNotificationsTitle={'New'}
			oldNotificationsTitle={'Older'}
			oldNotifications={readNotifications}
			newNotifications={unreadNotifications}
		/>
	)
}

export default Notifications
