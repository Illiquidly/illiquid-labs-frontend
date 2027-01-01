import { ComponentType, ReactNode } from 'react'

import { LayoutContainer } from 'components/layout/LayoutContainer'
import { BlueWarning } from 'components/ui/BlueWarning'
import { ListingCardProps } from 'modules/listings/types'
import { Listing } from './listing'
import { ListingActionsBar, OwnerActions } from './ListingActionsBar'
import { ListingGallery } from './ListingGallery'
import { NFTSummary } from './NFTSummary'
import { OwnerCard } from './OwnerCard'
import { SimilarListings } from './SimilarListings'
import { useCoverNFT } from './useCoverNFT'
import { SimilarListingsQuery } from './useSimilarListings'

interface AvailabilityProps {
	isAvailable: boolean
}

const Availability = ({ isAvailable }: AvailabilityProps) => (
	<div className='flex py-2'>
		{!isAvailable && (
			<BlueWarning className='h-12 w-full'>
				This item is no longer available
			</BlueWarning>
		)}
	</div>
)

interface ActivityProps {
	title: string
	table: ReactNode
}

/** Offers on the listing, or the participants of a raffle. */
const Activity = ({ title, table }: ActivityProps) => (
	<div className='flex flex-col py-2'>
		<h2 className='m-0 py-2 text-left text-base font-semibold leading-6 text-gray1000'>
			{title}
		</h2>
		{table}
	</div>
)

interface Props<Item> {
	listing: Listing
	/** Word before the date in the owner's card. */
	listedLabel?: string
	isAvailable: boolean
	listingsHref: string
	ownerActions: OwnerActions
	activity: ActivityProps
	/** Listings from the collection of the NFT on screen. */
	similarListings: {
		title: string
		getQuery: SimilarListingsQuery<Item>
		Card: ComponentType<ListingCardProps<Item>>
	}
	/** Terms of the listing, and what the viewer can do with it. */
	children: ReactNode
}

/** Details page of a trade, loan or raffle. */
export const ListingDetails = <Item extends { id: number }>({
	listing,
	listedLabel,
	isAvailable,
	listingsHref,
	ownerActions,
	activity,
	similarListings,
	children,
}: Props<Item>) => {
	const { nft, pickNFT } = useCoverNFT(listing.cover, listing.nfts)
	const { type, whitelistedAddress } = listing

	return (
		<LayoutContainer>
			<ListingActionsBar
				backHref={listingsHref}
				actions={ownerActions}
				shareText={`Checkout my ${type} on Illiquid Labs`}
			/>
			<Availability isAvailable={isAvailable} />

			<div className='flex flex-col gap-0 md:flex-row md:gap-8'>
				<div className='flex-1 md:w-[491px] md:flex-none'>
					<ListingGallery listing={listing} nft={nft} onViewAll={pickNFT} />
				</div>
				<div className='min-w-0 flex-1'>
					<NFTSummary nft={nft} isPrivate={Boolean(whitelistedAddress)} />
					<OwnerCard
						listing={listing}
						listedLabel={listedLabel}
						whitelistedAddress={whitelistedAddress}
					/>
					{children}
				</div>
			</div>

			<Activity title={activity.title} table={activity.table} />
			<SimilarListings
				title={similarListings.title}
				search={nft?.collectionName ?? ''}
				getQuery={similarListings.getQuery}
				Card={similarListings.Card}
			/>
		</LayoutContainer>
	)
}
