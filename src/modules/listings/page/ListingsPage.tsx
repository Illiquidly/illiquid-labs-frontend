import { ComponentType, useState } from 'react'

import { LayoutContainer } from 'components/layout/LayoutContainer'
import { LoadMoreButton } from 'components/ui/LoadMoreButton'
import { RadioGroup } from 'components/ui/RadioGroup'
import { PaginatedQueryOptions } from 'hooks/query/paginatedQueryOptions'
import { ListingGrid } from 'modules/listings/card/ListingGrid'
import {
	ListingCardProps,
	ListingsParams,
	ListingsSelection,
} from 'modules/listings/types'
import { cn } from 'utils/cn'
import { ListingsFiltersPanel } from './ListingsFiltersPanel'
import { ListingsToolbar } from './ListingsToolbar'
import { FiltersConfig, ListingsTab } from './types'
import { useFiltersToggle } from './useFiltersToggle'
import { useListings } from './useListings'

interface ListingsTabsProps<ListingsType extends string> {
	tabs: ListingsTab<ListingsType>[]
	value: ListingsType
	onChange: (listingsType: ListingsType) => void
}

/** Switches between all listings and the connected wallet's own. */
const ListingsTabs = <ListingsType extends string>({
	tabs,
	value,
	onChange,
}: ListingsTabsProps<ListingsType>) => (
	<div
		className={cn(
			'mt-3 flex sm:mt-6 md:mt-4',
			tabs.length > 2 ? 'md:max-w-[356px]' : 'md:max-w-[230px]',
		)}
	>
		<RadioGroup
			variant='tab'
			name='listings'
			value={value}
			onChange={onChange}
			options={tabs}
		/>
	</div>
)

interface Props<
	Listing,
	ListingsType extends string,
	Flag extends string,
> extends FiltersConfig<Flag> {
	tabs: ListingsTab<ListingsType>[]
	/** What the page starts with. The server loads the same listings. */
	defaultSelection: ListingsSelection<ListingsType, Flag>
	getQueryOptions: (
		params: ListingsParams<ListingsType, Flag>,
	) => PaginatedQueryOptions<Listing>
	Card: ComponentType<ListingCardProps<Listing>>
}

/** Trade, loan or raffle listings with tabs, search, filters and paging. */
export const ListingsPage = <
	Listing extends { id: number },
	ListingsType extends string,
	Flag extends string,
>({
	tabs,
	statusOptions,
	flagOptions,
	hasLookingFor,
	defaultSelection,
	getQueryOptions,
	Card,
}: Props<Listing, ListingsType, Flag>) => {
	const {
		listings,
		listingsType,
		changeListingsType,
		filters,
		setFilters,
		search,
		setSearch,
	} = useListings({ tabs, defaultSelection, getQueryOptions })
	const { isPanelOpen, handleFiltersClick } = useFiltersToggle({
		statusOptions,
		flagOptions,
		hasLookingFor,
		filters,
		onFiltersChange: setFilters,
	})
	const [isCompact, setIsCompact] = useState(false)

	return (
		<LayoutContainer>
			<div className='min-h-[1248px]'>
				<ListingsTabs
					tabs={tabs}
					value={listingsType}
					onChange={changeListingsType}
				/>
				<ListingsToolbar
					search={search}
					onSearchChange={setSearch}
					onFiltersClick={handleFiltersClick}
					isCompact={isCompact}
					onCompactChange={setIsCompact}
				/>

				<div className='mb-32 mt-3 flex gap-4 sm:mt-8'>
					{isPanelOpen && (
						<ListingsFiltersPanel
							statusOptions={statusOptions}
							flagOptions={flagOptions}
							hasLookingFor={hasLookingFor}
							filters={filters}
							onFiltersChange={setFilters}
						/>
					)}
					<div className='w-full'>
						<ListingGrid
							listings={listings.items}
							Card={Card}
							isCompact={isCompact}
							isLoading={listings.isLoading}
						/>
						<LoadMoreButton className='mt-3.5' list={listings} />
					</div>
				</div>
			</div>
		</LayoutContainer>
	)
}
