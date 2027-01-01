import { FilterOption } from 'types/options'

export const isSelected = (selected: FilterOption[], option: FilterOption) =>
	selected.some(({ value }) => value === option.value)

export const toggleOption = (selected: FilterOption[], option: FilterOption) =>
	isSelected(selected, option)
		? selected.filter(({ value }) => value !== option.value)
		: [...selected, option]
