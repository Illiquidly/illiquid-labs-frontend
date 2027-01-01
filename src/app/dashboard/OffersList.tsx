import { ComponentType } from 'react'

import { EmptyState } from 'components/ui/EmptyState'
import { Loader } from 'components/ui/loader/Loader'
import { Pagination } from './Pagination'
import { Offers } from './useOffers'

interface Props<Listing> {
	offers: Offers<Listing>
	Card: ComponentType<{ listing: Listing }>
}

/** One page of listings, each with the offers on it. */
export const OffersList = <Listing extends { id: number }>({
	offers,
	Card,
}: Props<Listing>) => (
	<div className='flex min-w-0 flex-1 flex-col items-center'>
		{offers.isPending && (
			<div className='flex min-h-[448px] items-center justify-center sm:min-h-[472px]'>
				<Loader />
			</div>
		)}
		{offers.listings?.length === 0 && (
			<EmptyState message='No listings match these filters.' />
		)}
		<div className='grid w-full grid-cols-1 gap-2 sm:gap-4 md:gap-4.5'>
			{offers.listings?.map(listing => (
				<div key={listing.id} className='min-w-0'>
					<Card listing={listing} />
				</div>
			))}
		</div>
		<div className='mt-auto pt-6'>
			<Pagination
				currentPage={offers.page}
				pageCount={offers.pageCount}
				onChange={offers.setPage}
			/>
		</div>
	</div>
)
