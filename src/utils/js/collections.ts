/** Deduplicates a list by a derived key, keeping the first match. */
export const uniqBy = <T>(items: T[], iteratee: (item: T) => unknown): T[] => {
	const seen = new Set<unknown>()
	return items.filter(item => {
		const key = iteratee(item)
		if (seen.has(key)) {
			return false
		}

		seen.add(key)
		return true
	})
}

/** Restricts a number to an inclusive range. */
export const clamp = (value: number, min: number, max: number) =>
	Math.min(max, Math.max(min, value))

/** Groups list items by a derived key. */
export const groupBy = <T>(
	items: T[],
	iteratee: (item: T) => string,
): Record<string, T[]> =>
	items.reduce<Record<string, T[]>>((groups, item) => {
		const key = iteratee(item)
		groups[key] = groups[key] ? [...groups[key], item] : [item]
		return groups
	}, {})
