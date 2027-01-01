import { ComponentType } from 'react'

import { EmptyState } from 'components/ui/EmptyState'
import { Loader } from 'components/ui/loader/Loader'
import { ListingCardProps } from 'modules/listings/types'
import { cn } from 'utils/cn'

/** Cards in the first rows, which are visible without scrolling. */
const PRIORITY_CARD_COUNT = 4

interface Props<Listing> {
	listings: Listing[]
	Card: ComponentType<ListingCardProps<Listing>>
	/** Fits more, narrower cards per row on desktop. */
	isCompact?: boolean
	isLoading: boolean
}

/** Responsive grid of trade, loan or raffle cards. */
export const ListingGrid = <Listing extends { id: number }>({
	listings,
	Card,
	isCompact = false,
	isLoading,
}: Props<Listing>) => {
	if (isLoading) {
		return (
			<div className='mt-[240px] flex items-center justify-center'>
				<Loader loadingText='loading...' />
			</div>
		)
	}

	if (!listings.length) {
		return <EmptyState message='No listings found.' />
	}

	return (
		<div
			className={cn(
				'grid grid-cols-1 gap-x-4 gap-y-2 overflow-auto sm:grid-cols-[repeat(auto-fill,minmax(332px,1fr))] sm:gap-x-6 sm:gap-y-4 md:w-full md:gap-x-3.5 md:gap-y-4.5',
				isCompact
					? 'md:grid-cols-[repeat(auto-fill,minmax(225px,1fr))]'
					: 'md:grid-cols-[repeat(auto-fill,minmax(245px,1fr))]',
			)}
		>
			{listings.map((listing, index) => (
				<div key={listing.id} className='h-full'>
					<Card
						listing={listing}
						isCompact={isCompact}
						isPriority={index < PRIORITY_CARD_COUNT}
					/>
				</div>
			))}
		</div>
	)
}
