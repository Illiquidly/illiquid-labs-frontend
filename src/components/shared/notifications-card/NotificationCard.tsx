import ImagePlaceholder from 'assets/images/ImagePlaceholder'
import NotificationsEmptyImage from 'assets/images/NotificationsEmptyImage'
import React from 'react'
import { Img } from 'react-image'
import { cn } from 'utils/cn'

type NotificationStatus = 'unread' | 'read'

type Notification<T> = {
	id: number
	data: T
	imageUrl: string[]
	typeBadge?: { icon?: React.ReactNode; background: string }
	message?: string
	actionMessage?: string
	status: NotificationStatus
	timeDescription: string
}

interface NotificationCardProps<T> {
	title?: string
	newNotificationsTitle?: string
	oldNotificationsTitle?: string
	newNotifications: Notification<T>[]
	oldNotifications: Notification<T>[]
	onNotificationClick: (data: T) => void
	fullWidth?: boolean
}

export default function NotificationCard<T>({
	title,
	newNotificationsTitle,
	oldNotificationsTitle,
	newNotifications,
	oldNotifications,
	onNotificationClick,
	fullWidth,
}: NotificationCardProps<T>) {
	return (
		<div className='flex flex-1 flex-col gap-2.5 rounded-[10px] border border-dark500 bg-dark400 px-0 pb-2 pt-[13px] shadow-[0px_25px_50px_-12px_rgba(48,69,113,0.25)]'>
			<div className='flex h-9 w-full flex-row items-center justify-between px-2.5'>
				<div className="font-['Inter'] text-xl font-semibold not-italic leading-[18px]">
					{title}
				</div>
			</div>
			<div className='flex items-center justify-center'>
				{!newNotifications.length && !oldNotifications.length && (
					<NotificationsEmptyImage />
				)}
			</div>
			{Boolean(newNotifications.length) && (
				<div
					className={cn(
						'mt-2.5 flex flex-col',
						!fullWidth && 'max-h-[288px]'
					)}
				>
					<div className='flex px-2.5'>
						<div className="font-['Inter'] text-xs font-medium not-italic leading-[18px]">
							{newNotificationsTitle}
						</div>
					</div>
					<div className='mt-2 flex flex-col overflow-auto px-2.5'>
						<div>
							{newNotifications.map(
								({
									id,
									message,
									actionMessage,
									data,
									timeDescription,
									imageUrl,
									typeBadge,
								}) => (
									<div
										onClick={() => onNotificationClick(data)}
										key={id}
										className='mt-0.5 flex h-[112px] cursor-pointer rounded-[10px] p-3 hover:bg-dark300'
									>
										<div>
											<div className='relative mr-[22px] flex h-[50px] w-[50px] rounded-full bg-gray300'>
												{imageUrl?.every(img => img === '') ? (
													<ImagePlaceholder width='25px' height='25px' />
												) : (
													<Img
														src={imageUrl ?? []}
														className='absolute h-full w-full overflow-hidden rounded-full'
													/>
												)}
												<div className='absolute -bottom-1.5 -right-2 flex h-6 w-6'>
													{typeBadge && (
														<div
															className='flex flex-1 items-center justify-center rounded-full'
															style={{ background: typeBadge.background }}
														>
															{typeBadge.icon}
														</div>
													)}
												</div>
											</div>
										</div>
										<div className='flex flex-col'>
											<div>
												<div className="font-['Inter'] text-sm font-medium not-italic leading-5 text-gray1000">
													{message}
												</div>
												<div className="font-['Inter'] text-sm font-medium not-italic leading-5 text-primary200">
													{actionMessage}
												</div>
											</div>
											<div className="font-['Inter'] text-xs font-semibold not-italic leading-[18px] text-primary200">
												{timeDescription}
											</div>
										</div>
										<div className='ml-auto flex items-center'>
											<div className='h-2.5 w-2.5 rounded-full bg-primary100' />
										</div>
									</div>
								)
							)}
						</div>
					</div>
				</div>
			)}
			{Boolean(oldNotifications.length) && (
				<div
					className={cn(
						'mt-2.5 flex flex-col',
						!fullWidth && 'max-h-[288px]'
					)}
				>
					<div className='flex px-2.5'>
						<div className="font-['Inter'] text-xs font-medium not-italic leading-[18px]">
							{oldNotificationsTitle}
						</div>
					</div>
					<div className='mt-2 flex flex-col overflow-auto px-2.5'>
						<div>
							{oldNotifications.map(
								({
									id,
									message,
									actionMessage,
									timeDescription,
									data,
									imageUrl,
									typeBadge,
								}) => (
									<div
										onClick={() => onNotificationClick(data)}
										key={id}
										className='mt-0.5 flex h-[112px] cursor-pointer rounded-[10px] p-3 hover:bg-dark300'
									>
										<div>
											<div className='relative mr-[22px] flex h-[50px] w-[50px] rounded-full bg-gray300'>
												{imageUrl?.every(img => img === '') ? (
													<ImagePlaceholder width='25px' height='25px' />
												) : (
													<Img
														src={imageUrl ?? []}
														className='absolute h-full w-full overflow-hidden rounded-full'
													/>
												)}
												<div className='absolute -bottom-1.5 -right-2 flex h-6 w-6'>
													{typeBadge && (
														<div
															className='flex flex-1 items-center justify-center rounded-full'
															style={{ background: typeBadge.background }}
														>
															{typeBadge.icon}
														</div>
													)}
												</div>
											</div>
										</div>
										<div className='flex flex-col'>
											<div>
												<div className="font-['Inter'] text-sm font-medium not-italic leading-5 text-gray600">
													{message}
												</div>
												<div className="font-['Inter'] text-sm font-medium not-italic leading-5 text-gray600">
													{actionMessage}
												</div>
											</div>
											<div className="font-['Inter'] text-xs font-semibold not-italic leading-[18px]">
												{timeDescription}
											</div>
										</div>
										<div className='ml-auto flex items-center'>
											<div className='h-2.5 w-2.5 rounded-full bg-primary100' />
										</div>
									</div>
								)
							)}
						</div>
					</div>
				</div>
			)}
		</div>
	)
}

NotificationCard.defaultProps = {
	title: '',
	newNotificationsTitle: '',
	oldNotificationsTitle: '',
	fullWidth: false,
}
