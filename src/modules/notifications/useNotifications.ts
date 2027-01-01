import { useQuery } from '@tanstack/react-query'

import { NO_WALLET } from 'modules/wallet/constants'
import { useAddress } from 'modules/wallet/useAddress'
import { useNetworkName } from 'modules/wallet/useWallet'
import {
	compareNewestFirst,
	toLoanNotification,
	toTradeNotification,
} from './notification'
import { notificationKeys } from './notificationKeys'
import { NotificationsService } from './notificationsService'

const LATEST = { page: 1, limit: 30 }

/** Trade and loan notifications of the connected wallet, newest first, split by read status. */
export const useNotifications = () => {
	const networkName = useNetworkName()
	const user = useAddress()
	const enabled = user !== NO_WALLET

	const { data: trades } = useQuery({
		queryKey: notificationKeys.list('trade', networkName, user),
		queryFn: () =>
			NotificationsService.getTradeNotifications(networkName, user, LATEST),
		enabled,
	})
	const { data: loans } = useQuery({
		queryKey: notificationKeys.list('loan', networkName, user),
		queryFn: () =>
			NotificationsService.getLoanNotifications(networkName, user, LATEST),
		enabled,
	})

	const notifications = [
		...(trades?.data ?? []).map(toTradeNotification),
		...(loans?.data ?? []).map(toLoanNotification),
	].toSorted(compareNewestFirst)

	return {
		isEmpty: notifications.length === 0,
		sections: [
			{
				title: 'New',
				notifications: notifications.filter(({ isUnread }) => isUnread),
			},
			{
				title: 'Older',
				notifications: notifications.filter(({ isUnread }) => !isUnread),
			},
		],
	}
}
