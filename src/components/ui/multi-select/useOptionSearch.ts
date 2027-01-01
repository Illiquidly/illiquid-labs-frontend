import { useState } from 'react'

import { FilterOption } from 'types/options'

/** Typed search, and the options whose label starts with it. */
export const useOptionSearch = (options: FilterOption[]) => {
	const [search, setSearch] = useState('')

	return {
		search,
		setSearch,
		foundOptions: options.filter(({ label }) =>
			label.toLowerCase().startsWith(search.toLowerCase()),
		),
	}
}
