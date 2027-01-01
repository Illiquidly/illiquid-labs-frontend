'use client'

import { NotificationsEmptyImage } from 'assets/images/NotificationsEmptyImage'
import { cn } from 'utils/cn'
import { Notification } from './notification'
import { NotificationItem } from './NotificationItem'
import { useNotifications } from './useNotifications'

const NoNotifications = () => (
	<div className='flex flex-1 items-center justify-center px-2.5 pb-4'>
		<NotificationsEmptyImage className='h-auto w-full max-w-[280px]' />
	</div>
)

interface NotificationsSectionProps extends Props {
	title: string
	notifications: Notification[]
}

const NotificationsSection = ({
	title,
	notifications,
	isFullPage,
	onOpen,
}: NotificationsSectionProps) => {
	if (!notifications.length) {
		return null
	}

	return (
		<section
			className={cn('mt-2.5 flex flex-col', !isFullPage && 'max-h-[288px]')}
		>
			<h3 className='m-0 px-2.5 text-xs font-medium leading-[18px]'>{title}</h3>
			<div className='mt-2 flex flex-col overflow-auto px-2.5'>
				{notifications.map(notification => (
					<NotificationItem
						key={notification.key}
						notification={notification}
						onOpen={onOpen}
					/>
				))}
			</div>
		</section>
	)
}

interface Props {
	/** Shows every notification instead of scrolling inside a popup. */
	isFullPage?: boolean
	/** Called when the user follows a notification. */
	onOpen?: () => void
}

export const Notifications = ({ isFullPage, onOpen }: Props) => {
	const { sections, isEmpty } = useNotifications()

	return (
		<div className='flex min-h-[420px] flex-1 flex-col gap-2.5 rounded-card border border-dark500 bg-dark400 px-0 pb-2 pt-3 shadow-[0px_25px_50px_-12px_rgba(48,69,113,0.25)]'>
			<h2 className='m-0 flex h-9 items-center px-2.5 text-xl font-semibold leading-[18px]'>
				Notifications
			</h2>
			{isEmpty && <NoNotifications />}
			{sections.map(({ title, notifications }) => (
				<NotificationsSection
					key={title}
					title={title}
					notifications={notifications}
					isFullPage={isFullPage}
					onOpen={onOpen}
				/>
			))}
		</div>
	)
}
