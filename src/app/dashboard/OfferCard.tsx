import Link from 'next/link'
import { ReactNode, useState } from 'react'

import { VerifiedIcon } from 'assets/icons/16pt/VerifiedIcon'
import { Button } from 'components/ui/button/Button'
import { OverflowTip } from 'components/ui/OverflowTip'
import { useVerifiedCollections } from 'modules/collections/useVerifiedCollections'
import { ListingBadge, BadgeContent } from 'modules/listings/card/ListingBadge'
import { ListingImagePreviews } from 'modules/listings/card/ListingImagePreviews'
import { Listing } from 'modules/listings/details/listing'
import { NFTImage } from 'modules/nfts/NFTImage'
import { NFT } from 'modules/nfts/types'
import { PrivateTradeBadge } from 'modules/trades/PrivateTradeBadge'
import { cn } from 'utils/cn'

interface PicturesProps {
	imageUrl: NFT['imageUrl'] | undefined
	nfts: NFT[]
}

const Pictures = ({ imageUrl, nfts }: PicturesProps) => (
	<div className='relative flex aspect-square w-full shrink-0 items-center justify-center overflow-hidden rounded-lg bg-neutral900 sm:w-[280px] sm:rounded-r-none sm:rounded-bl-none'>
		<NFTImage
			imageUrl={imageUrl}
			placeholderClassName='h-[57.87px] w-[61.56px]'
			className='absolute z-listing-img max-h-full max-w-full overflow-hidden transition-transform duration-200 hover:scale-[1.02]'
		/>
		<ListingImagePreviews nfts={nfts} />
	</div>
)

interface TitleProps {
	name?: string
	isPrivate: boolean
}

const Title = ({ name, isPrivate }: TitleProps) => (
	<div className='flex'>
		<div className='flex min-w-0 flex-1'>
			<OverflowTip>
				<div className='text-[21px] font-bold leading-[30px] tracking-[-0.02em] text-natural50 sm:text-[36px] sm:leading-[44px]'>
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
		<>
			<OverflowTip>
				<div className='font-medium tracking-[-0.02em] text-natural300'>{name}</div>
			</OverflowTip>
			{isVerified(address) && (
				<div className='ml-1 mt-1.5'>
					<VerifiedIcon width='17.27px' height='17.27px' />
				</div>
			)}
		</>
	)
}

interface BadgesProps {
	nftCount: number
	stateBadge: BadgeContent
}

const Badges = ({ nftCount, stateBadge }: BadgesProps) => (
	<div className='ml-auto flex'>
		{nftCount > 1 && <ListingBadge badge={{ label: `${nftCount} NFTs` }} />}
		<ListingBadge badge={stateBadge} />
	</div>
)

interface DetailsProps {
	showLabel: string
	hideLabel: string
	children: ReactNode
}

/** Button that shows and hides the offers or participants. */
const Details = ({ showLabel, hideLabel, children }: DetailsProps) => {
	const [isExpanded, setIsExpanded] = useState(false)

	return (
		<>
			<div className='flex max-h-10 flex-1'>
				<Button
					fullWidth
					aria-expanded={isExpanded}
					className={cn('!rounded-t-none', isExpanded && '!rounded-b-none')}
					variant={isExpanded ? 'dark' : 'primary'}
					onClick={() => setIsExpanded(!isExpanded)}
				>
					{isExpanded ? hideLabel : showLabel}
				</Button>
			</div>
			{isExpanded && children}
		</>
	)
}

interface Props {
	href: string
	listing: Listing
	stateBadge: BadgeContent
	/** Button that shows the table below the card. */
	showLabel?: string
	hideLabel?: string
	/** Offers on the listing, or the participants of a raffle. */
	table: ReactNode
	children: ReactNode
}

/** Wide card of a listing on the dashboard, with its offers or participants below it. */
export const OfferCard = ({
	href,
	listing,
	stateBadge,
	showLabel = 'See offers',
	hideLabel = 'Hide offers',
	table,
	children,
}: Props) => {
	const { cover, nfts, whitelistedAddress } = listing

	return (
		<div className='flex flex-col'>
			<Link
				href={href}
				className='relative flex w-full cursor-pointer flex-col overflow-hidden rounded-t-card border-[1.5px] border-dark500 bg-secondary500 shadow-[0px_1px_3px_rgba(16,24,40,0.1),0px_1px_2px_rgba(16,24,40,0.06)] sm:flex-row sm:border-transparent'
			>
				<Pictures imageUrl={cover?.imageUrl} nfts={nfts} />
				<div className='flex min-w-0 flex-col px-3 pb-3 sm:flex-1 sm:pb-0 sm:pl-4.5'>
					<div className='mt-3 flex min-h-[62px] flex-col sm:min-h-0'>
						<Title name={cover?.name} isPrivate={Boolean(whitelistedAddress)} />
						<div className='flex items-center'>
							<Collection
								name={cover?.collectionName}
								address={cover?.collectionAddress}
							/>
							<Badges nftCount={nfts.length} stateBadge={stateBadge} />
						</div>
					</div>
					{children}
				</div>
			</Link>
			<Details showLabel={showLabel} hideLabel={hideLabel}>
				{table}
			</Details>
		</div>
	)
}
