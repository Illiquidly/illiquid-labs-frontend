import { ReactNode } from 'react'

import { CollectionsBoxesIcon } from 'assets/icons/mixed/CollectionsBoxesIcon'
import { LookingForCompassIcon } from 'assets/icons/mixed/LookingForCompassIcon'
import { TargetIcon } from 'assets/icons/mixed/TargetIcon'
import { FilterOption } from 'types/options'

type SelectFilterKey = 'statuses' | 'collections' | 'lookingForCollections'

export interface SelectFilter {
	key: SelectFilterKey
	title: string
	optionsTitle: string
	icon: ReactNode
	options: FilterOption[]
	placeholder?: string
}

interface Options {
	statusOptions: FilterOption[]
	collectionOptions: FilterOption[]
	hasLookingFor?: boolean
}

/** Multi-select filters of a listings page, shown as accordions on desktop and a modal below. */
export const getSelectFilters = ({
	statusOptions,
	collectionOptions,
	hasLookingFor,
}: Options): SelectFilter[] => {
	const filters: SelectFilter[] = [
		{
			key: 'statuses',
			title: 'Status',
			optionsTitle: 'Status',
			icon: <TargetIcon />,
			options: statusOptions,
		},
		{
			key: 'collections',
			title: 'Collections',
			optionsTitle: 'NFT Collection',
			icon: <CollectionsBoxesIcon />,
			options: collectionOptions,
			placeholder: 'Search collections...',
		},
	]

	if (hasLookingFor) {
		filters.push({
			key: 'lookingForCollections',
			title: 'Looking for',
			optionsTitle: 'NFT Collection',
			icon: <LookingForCompassIcon />,
			options: collectionOptions,
			placeholder: 'Search collections...',
		})
	}

	return filters
}
