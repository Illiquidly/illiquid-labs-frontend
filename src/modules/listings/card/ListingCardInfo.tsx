import { VerifiedIcon } from 'assets/icons/16pt/VerifiedIcon'
import { OverflowTip } from 'components/ui/OverflowTip'
import { useVerifiedCollections } from 'modules/collections/useVerifiedCollections'
import { Listing } from 'modules/listings/details/listing'
import { PrivateTradeBadge } from 'modules/trades/PrivateTradeBadge'
import { cn } from 'utils/cn'
import { BadgeContent, ListingBadge } from './ListingBadge'

interface TitleProps {
	name?: string
	isPrivate: boolean
}

const Title = ({ name, isPrivate }: TitleProps) => (
	<div className='flex min-w-0'>
		<div className='flex min-w-0 flex-1'>
			<OverflowTip>
				<div className='text-[21px] font-bold leading-[30px] tracking-[-0.02em] text-natural50'>
					{name}
				</div>
			</OverflowTip>
		</div>
		{isPrivate && <PrivateTradeBadge />}
	</div>
)

interface CollectionProps {
	name?: string
	address?: string
}

const Collection = ({ name, address }: CollectionProps) => {
	const { isVerified } = useVerifiedCollections()

	return (
		<div className='flex min-h-10 items-start'>
			<div className='line-clamp-2 min-w-0 break-words text-sm font-medium leading-5 tracking-[-0.02em] text-natural300'>
				{name}
			</div>
			{isVerified(address) && (
				<div className='ml-1 shrink-0'>
					<VerifiedIcon width='17.27px' height='17.27px' />
				</div>
			)}
		</div>
	)
}

interface BadgesProps {
	nftCount: number
	stateBadge: BadgeContent
}

const Badges = ({ nftCount, stateBadge }: BadgesProps) => (
	<div className='flex min-h-[18px] items-center gap-1'>
		{nftCount > 1 && <ListingBadge badge={{ label: `${nftCount} NFTs` }} />}
		<ListingBadge badge={stateBadge} />
	</div>
)

interface Props {
	listing: Listing
	stateBadge: BadgeContent
	className: string
}

/** Name, collection and badges of a listing. */
export const ListingCardInfo = ({ listing, stateBadge, className }: Props) => (
	<div className={cn('flex min-h-[92px] flex-col', className)}>
		<Title
			name={listing.cover?.name}
			isPrivate={Boolean(listing.whitelistedAddress)}
		/>
		<div className='flex flex-col gap-1'>
			<Collection
				name={listing.cover?.collectionName}
				address={listing.cover?.collectionAddress}
			/>
			<Badges nftCount={listing.nfts.length} stateBadge={stateBadge} />
		</div>
	</div>
)
