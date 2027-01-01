import EmptyBox from 'assets/images/EmptyBox'
import { Loader } from 'components/ui'
import React from 'react'
import { cn } from 'utils/cn'

export enum GRID_TYPE {
	SMALL = 0,
	BIG = 1,
}

const listingGridClassByType = {
	[GRID_TYPE.SMALL]:
		'grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-[repeat(auto-fill,minmax(332px,1fr))] sm:gap-x-6 sm:gap-y-4 md:grid-cols-[repeat(auto-fill,minmax(245px,1fr))] md:gap-x-3.5 md:gap-y-4.5',
	[GRID_TYPE.BIG]:
		'grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-[repeat(auto-fill,minmax(332px,1fr))] sm:gap-x-6 sm:gap-y-4 md:grid-cols-[repeat(auto-fill,minmax(225px,1fr))] md:gap-x-3.5 md:gap-y-4.5',
}

interface ListingGridProps {
	gridType?: GRID_TYPE
	isLoading?: boolean
	children: React.ReactNode
}

/** Shared loading state and responsive CSS grid used by trade, loan, and raffle listing pages. */
export function ListingGrid({
	gridType = GRID_TYPE.SMALL,
	isLoading,
	children,
}: ListingGridProps) {
	if (isLoading) {
		return (
			<div className='mt-[240px] flex items-center justify-center'>
				<Loader loadingText='loading...' />
			</div>
		)
	}

	const listings = React.Children.toArray(children).filter(Boolean)

	if (listings.length === 0) {
		return (
			<div className='flex min-h-[448px] flex-col items-center justify-center gap-4 px-4 text-center sm:min-h-[472px] sm:gap-6'>
				<EmptyBox />
				<div className='max-w-[524px] font-body text-base font-normal leading-6 text-gray1000 sm:text-2xl sm:leading-8'>
					No listings found.
				</div>
			</div>
		)
	}

	return (
		<div
			className={cn(
				'grid overflow-auto md:w-full',
				listingGridClassByType[gridType],
			)}
		>
			{children}
		</div>
	)
}
