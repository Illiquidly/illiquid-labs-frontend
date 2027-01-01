import Link from 'next/link'

import { TradeIcon } from 'assets/icons/mixed/TradeIcon'
import { WalletIcon } from 'assets/icons/mixed/WalletIcon'
import { RelativeTime } from 'components/ui/RelativeTime'
import { NFTImage } from 'modules/nfts/NFTImage'
import { cn } from 'utils/cn'
import { Notification } from './notification'
import { TEXT_BY_NOTIFICATION_TYPE } from './notificationTexts'

const ICON_BY_KIND = { trade: TradeIcon, loan: WalletIcon }

type PictureProps = Pick<Notification, 'kind' | 'imageUrl'>

const Picture = ({ kind, imageUrl }: PictureProps) => {
	const Icon = ICON_BY_KIND[kind]

	return (
		<div className='relative mr-5.5 flex h-[50px] w-[50px] shrink-0 rounded-full bg-gray300'>
			<NFTImage
				imageUrl={imageUrl}
				placeholderClassName='size-[25px]'
				className='absolute h-full w-full overflow-hidden rounded-full'
			/>
			<div className='absolute -bottom-1.5 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[linear-gradient(135deg,#61EA77_0%,#22BB28_100%)]'>
				<Icon width='15px' height='17px' color='#fff' />
			</div>
		</div>
	)
}

type MessageProps = Pick<Notification, 'type' | 'time' | 'isUnread'>

const Message = ({ type, time, isUnread }: MessageProps) => {
	const text = TEXT_BY_NOTIFICATION_TYPE[type]

	return (
		<div className='flex flex-col'>
			<div
				className={cn(
					'text-sm font-medium leading-5',
					isUnread ? 'text-gray1000' : 'text-gray600',
				)}
			>
				{text?.message}
			</div>
			<div
				className={cn(
					'text-sm font-medium leading-5',
					isUnread ? 'text-primary200' : 'text-gray600',
				)}
			>
				{text?.action}
			</div>
			<div
				className={cn(
					'text-xs font-semibold leading-[18px]',
					isUnread && 'text-primary200',
				)}
			>
				<RelativeTime date={time} />
			</div>
		</div>
	)
}

interface Props {
	notification: Notification
	onOpen?: () => void
}

export const NotificationItem = ({ notification, onOpen }: Props) => {
	const { kind, type, href, time, imageUrl, isUnread } = notification

	return (
		<Link
			href={href}
			onClick={onOpen}
			className='mt-0.5 flex h-[112px] cursor-pointer rounded-card p-3 hover:bg-dark300'
		>
			<Picture kind={kind} imageUrl={imageUrl} />
			<Message type={type} time={time} isUnread={isUnread} />
			<div className='ml-auto flex items-center'>
				<div className='h-2.5 w-2.5 rounded-full bg-primary100' />
			</div>
		</Link>
	)
}
