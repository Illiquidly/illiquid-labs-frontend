import { ReactNode } from 'react'

import { CalendarIcon } from 'assets/icons/mixed/CalendarIcon'
import { TradeIcon } from 'assets/icons/mixed/TradeIcon'
import { WalletIcon } from 'assets/icons/mixed/WalletIcon'
import { RelativeTime } from 'components/ui/RelativeTime'
import { useNameService } from 'modules/profiles/useNameService'
import { UserAvatar } from 'modules/profiles/UserAvatar'
import { cn } from 'utils/cn'
import { Listing } from './listing'

const ICON_SIZE = '20px'

interface RowProps {
	className?: string
	children: ReactNode
}

const Row = ({ className, children }: RowProps) => (
	<div
		className={cn(
			'flex min-h-10 w-full items-center gap-1 overflow-hidden bg-dark300 p-2 text-sm leading-4 text-gray600 first-of-type:rounded-t last-of-type:rounded-b',
			className,
		)}
	>
		<div className='flex w-full items-center overflow-hidden'>{children}</div>
	</div>
)

interface OwnerCommentProps {
	imageUrl?: string
	name?: string
	comment: string
	className?: string
}

const OwnerComment = ({
	imageUrl,
	name,
	comment,
	className,
}: OwnerCommentProps) => (
	<Row className={className}>
		<div className='h-6 w-6 overflow-hidden rounded'>
			<UserAvatar imageUrl={imageUrl} />
		</div>
		{name && (
			<div className='ml-1 text-center font-body text-sm font-semibold leading-4 tracking-[-0.02em] text-gray1000'>
				{name}
			</div>
		)}
		<div className='ml-1 flex-1'>{`''${comment}''`}</div>
	</Row>
)

interface Props {
	listing: Listing
	/** Word before the date. */
	listedLabel?: string
	/** Wallet a private trade is reserved for. */
	whitelistedAddress?: string
	/** Background of the rows, when the card sits on a panel of the default color. */
	itemClassName?: string
}

/** Who created a listing, their comment, and when. */
export const OwnerCard = ({
	listing,
	listedLabel = 'Listed',
	whitelistedAddress,
	itemClassName,
}: Props) => {
	const { owner, comment = '', listedAt } = listing
	const [profile] = useNameService([owner])
	const name = profile?.publicName ?? profile?.name

	const rows = [
		{ id: 'owner', Icon: WalletIcon, value: owner },
		{
			id: 'listedAt',
			Icon: CalendarIcon,
			value: (
				<>
					{listedLabel && `${listedLabel} `}
					<RelativeTime date={listedAt} />
				</>
			),
		},
		...(whitelistedAddress
			? [{ id: 'whitelisted', Icon: TradeIcon, value: whitelistedAddress }]
			: []),
	]

	return (
		<div className='flex py-2'>
			<div className='relative flex w-full flex-col gap-0.5 rounded-button'>
				<OwnerComment
					imageUrl={profile?.image}
					name={name}
					comment={comment}
					className={itemClassName}
				/>
				{rows.map(({ id, Icon, value }) => (
					<Row key={id} className={itemClassName}>
						<Icon width={ICON_SIZE} height={ICON_SIZE} color='#fff' />
						<div className='ml-2 flex-1'>{value}</div>
					</Row>
				))}
			</div>
		</div>
	)
}
