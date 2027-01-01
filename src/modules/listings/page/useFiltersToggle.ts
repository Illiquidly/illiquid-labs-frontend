import { useState } from 'react'

import { openModal } from 'components/dialogs/openModal'
import { useIsTablet } from 'hooks/react/useMediaQuery'
import { ListingsFiltersModal } from './lazyModals'
import { FiltersProps } from './types'

/** Opens the filters: a panel next to the listings on desktop, a dialog below that. */
export const useFiltersToggle = <Flag extends string>({
	filters,
	onFiltersChange,
	...filtersConfig
}: FiltersProps<Flag>) => {
	const isTablet = useIsTablet()
	const [isPanelOpen, setIsPanelOpen] = useState(false)

	const handleFiltersClick = async () => {
		if (!isTablet) {
			setIsPanelOpen(!isPanelOpen)
			return
		}

		const newFilters = await openModal(ListingsFiltersModal, {
			initialFilters: filters,
			...filtersConfig,
		})

		onFiltersChange(newFilters)
	}

	return { isPanelOpen, handleFiltersClick }
}
