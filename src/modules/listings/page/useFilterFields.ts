import { useVerifiedCollections } from 'modules/collections/useVerifiedCollections'
import { FilterOption } from 'types/options'
import { getSelectFilters } from './getSelectFilters'
import { FiltersProps } from './types'

export type FilterFields = ReturnType<typeof useFilterFields>

/** Filters a listings page offers, each with its current value and setter. */
export const useFilterFields = <Flag extends string>({
	filters,
	onFiltersChange,
	statusOptions,
	flagOptions,
	hasLookingFor,
}: FiltersProps<Flag>) => {
	const { collectionOptions } = useVerifiedCollections()

	const selectFields = getSelectFilters({
		statusOptions,
		collectionOptions,
		hasLookingFor,
	}).map(filter => ({
		...filter,
		value: filters[filter.key],
		onChange: (selected: FilterOption[]) =>
			onFiltersChange({ ...filters, [filter.key]: selected }),
	}))

	const flagFields = flagOptions.map(({ flag, label }) => ({
		flag,
		label,
		isChecked: filters.flags[flag],
		onChange: (isChecked: boolean) =>
			onFiltersChange({
				...filters,
				flags: { ...filters.flags, [flag]: isChecked },
			}),
	}))

	return { selectFields, flagFields }
}
