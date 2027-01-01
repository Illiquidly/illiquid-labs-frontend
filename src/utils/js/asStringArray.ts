/** Narrows i18next `returnObjects` results to a string array. */
export const asStringArray = (value: unknown): string[] => {
	if (!Array.isArray(value)) {
		return []
	}

	return value.map(item => String(item))
}
