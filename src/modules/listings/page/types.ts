import { ListingsFilters } from 'modules/listings/types'
import { FilterOption } from 'types/options'

/** Which filters a listings page offers. */
export interface FiltersConfig<Flag extends string> {
	statusOptions: FilterOption[]
	flagOptions: readonly { flag: Flag; label: string }[]
	/** Adds the "Looking for" collection filter. Only trades have it. */
	hasLookingFor?: boolean
}

export interface FiltersProps<Flag extends string> extends FiltersConfig<Flag> {
	filters: ListingsFilters<Flag>
	onFiltersChange: (filters: ListingsFilters<Flag>) => void
}

export interface ListingsTab<ListingsType extends string> {
	value: ListingsType
	label: string
	/** Statuses to select when the tab opens. Without them the current ones stay. */
	statuses?: FilterOption[]
}
