import Link from 'next/link'
import { ReactNode } from 'react'

import { Listing } from 'modules/listings/details/listing'
import { NFTImage } from 'modules/nfts/NFTImage'
import { cn } from 'utils/cn'
import { LikeButton } from './LikeButton'
import { BadgeContent } from './ListingBadge'
import { ListingCardInfo } from './ListingCardInfo'
import { ListingImagePreviews } from './ListingImagePreviews'

interface CoverProps {
	listing: Listing
	isPriority: boolean
}

/** Cover of a listing, with a like button and thumbnails of everything in it. */
const Cover = ({ listing, isPriority }: CoverProps) => (
	<div className='relative flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-neutral900'>
		<NFTImage
			imageUrl={listing.cover?.imageUrl}
			isPriority={isPriority}
			placeholderClassName='h-[57.87px] w-[61.56px]'
			className='absolute z-listing-img max-h-full max-w-full overflow-hidden transition-transform duration-200 hover:scale-[1.02]'
		/>
		<LikeButton listing={listing} />
		<ListingImagePreviews nfts={listing.nfts} />
	</div>
)

interface Props {
	listing: Listing
	href: string
	isPriority: boolean
	stateBadge: BadgeContent
	/** Strip between the image and the title, e.g. a loan's default progress. */
	divider?: ReactNode
	/** Panel attached below the card, e.g. a raffle's winner. */
	footer?: ReactNode
	children: ReactNode
}

/** Frame shared by trade, loan and raffle cards: image, name, collection and badges. */
export const ListingCard = ({
	listing,
	href,
	isPriority,
	stateBadge,
	divider,
	footer,
	children,
}: Props) => (
	<Link href={href} className='flex h-full flex-col'>
		<div
			className={cn(
				'relative flex w-full flex-1 cursor-pointer flex-col border-[1.5px] border-dark500 bg-secondary500 p-3 shadow-[0px_1px_3px_rgba(16,24,40,0.1),0px_1px_2px_rgba(16,24,40,0.06)]',
				footer ? 'rounded-t-card border-b-0' : 'rounded-card',
				Boolean(divider) && 'overflow-hidden',
			)}
		>
			<Cover listing={listing} isPriority={isPriority} />
			{divider}
			<ListingCardInfo
				listing={listing}
				stateBadge={stateBadge}
				className={divider ? 'mt-2' : 'mt-3'}
			/>
			<div className='mt-auto'>{children}</div>
		</div>
		{footer}
	</Link>
)
