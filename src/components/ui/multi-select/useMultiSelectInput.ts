import { ChangeEvent, MouseEvent, useState } from 'react'

import { useDropdown } from 'components/ui/dropdown/useDropdown'
import { FilterOption } from 'types/options'
import { useOptionSearch } from './useOptionSearch'

/** Search and open state of a `MultiSelectInput`. The list opens below the whole control. */
export const useMultiSelectInput = (options: FilterOption[]) => {
	const { search, setSearch, foundOptions } = useOptionSearch(options)
	const [control, setControl] = useState<HTMLDivElement | null>(null)
	const {
		isOpen,
		open,
		close,
		containerRef,
		handleKeyDown,
		setTrigger,
		setDropdown,
		dropdownStyle,
	} = useDropdown({ anchor: control, onClose: () => setSearch('') })

	const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
		setSearch(event.target.value)
		open()
	}

	const handleClose = (event: MouseEvent) => {
		// Otherwise the click also reaches the control and opens the list again.
		event.stopPropagation()
		close()
	}

	return {
		isOpen,
		open,
		search,
		foundOptions,
		handleSearch,
		handleClose,
		handleKeyDown,
		containerRef,
		setControl,
		setTrigger,
		setDropdown,
		dropdownStyle,
	}
}
