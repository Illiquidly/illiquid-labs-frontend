import { useState } from 'react'

import { useSubmitModal } from 'components/dialogs/useSubmitModal'
import { ListingsFilters } from 'modules/listings/types'
import { SelectFilter } from './getSelectFilters'
import { FiltersConfig } from './types'
import { useFilterFields } from './useFilterFields'

interface Options extends FiltersConfig<string> {
	initialFilters: ListingsFilters
}

/** Draft of the filters, and which multi-select is open. Nothing changes outside until applied. */
export const useListingsFiltersModal = ({
	initialFilters,
	...filtersConfig
}: Options) => {
	const { submit, close } = useSubmitModal<ListingsFilters>()
	const [filters, setFilters] = useState(initialFilters)
	const [openKey, setOpenKey] = useState<SelectFilter['key']>()
	const { selectFields, flagFields } = useFilterFields({
		...filtersConfig,
		filters,
		onFiltersChange: setFilters,
	})

	return {
		selectFields,
		flagFields,
		openField: selectFields.find(({ key }) => key === openKey),
		openSelect: setOpenKey,
		closeSelect: () => setOpenKey(undefined),
		applyFilters: () => submit(filters),
		close,
	}
}
