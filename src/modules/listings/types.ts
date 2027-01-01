import { NetworkName } from 'types/common'
import { FilterOption } from 'types/options'

/** Filters shared by every listings page. `Flag` names the checkboxes a page offers. */
export interface ListingsFilters<Flag extends string = string> {
	statuses: FilterOption[]
	collections: FilterOption[]
	/** Collections the owner wants in return. Only trades offer this filter. */
	lookingForCollections: FilterOption[]
	flags: Record<Flag, boolean>
}

/** What a visitor can pick on a listings page. */
export interface ListingsSelection<
	ListingsType extends string,
	Flag extends string,
> {
	listingsType: ListingsType
	filters: ListingsFilters<Flag>
	search: string
}

/** Everything a page of listings depends on, and therefore all of its query key. */
export interface ListingsParams<
	ListingsType extends string,
	Flag extends string,
> extends ListingsSelection<ListingsType, Flag> {
	networkName: NetworkName
	myAddress: string
}

/** What the grid gives every card. */
export interface ListingCardProps<Listing> {
	listing: Listing
	/** Leaves out or shrinks details, for narrower cards. */
	isCompact: boolean
	/** True for cards visible without scrolling. Their image loads first. */
	isPriority: boolean
}
