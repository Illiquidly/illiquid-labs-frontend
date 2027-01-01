import { ComponentType } from 'react'

import { ListingGrid } from 'modules/listings/card/ListingGrid'
import { ListingCardProps } from 'modules/listings/types'
import { SimilarListingsQuery, useSimilarListings } from './useSimilarListings'

interface Props<Item> {
	title: string
	/** Collection the listings should be from. */
	search: string
	getQuery: SimilarListingsQuery<Item>
	Card: ComponentType<ListingCardProps<Item>>
}

/** Section with listings from the same collection, below a listing's details. */
export const SimilarListings = <Item extends { id: number }>({
	title,
	search,
	getQuery,
	Card,
}: Props<Item>) => {
	const { listings, isLoading } = useSimilarListings(search, getQuery)

	return (
		<section className='flex min-h-[400px] flex-col pb-12'>
			<h2 className='m-0 mb-4 font-body text-xl font-semibold leading-7 sm:mb-6 sm:text-2xl'>
				{title}
			</h2>
			<div className='w-full'>
				<ListingGrid listings={listings} Card={Card} isLoading={isLoading} />
			</div>
		</section>
	)
}
