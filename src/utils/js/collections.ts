/** Returns the first item in a list. */
export const first = <T,>(items?: T[] | null): T | undefined => items?.[0]

/** Returns the last item in a list. */
export const last = <T,>(items?: T[] | null): T | undefined =>
	items?.[items.length - 1]

/** Returns a random item from a list. */
export const sample = <T,>(items?: T[] | null): T | undefined => {
	if (!items?.length) {
		return undefined
	}

	return items[Math.floor(Math.random() * items.length)]
}

/** Deduplicates a list by a derived key, keeping the first match. */
export const uniqBy = <T,>(items: T[], iteratee: (item: T) => unknown): T[] => {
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
export const groupBy = <T,>(
	items: T[],
	iteratee: (item: T) => string
): Record<string, T[]> =>
	items.reduce<Record<string, T[]>>((groups, item) => {
		const key = iteratee(item)
		groups[key] = groups[key] ? [...groups[key], item] : [item]
		return groups
	}, {})

/** Copies an object without the listed keys. */
export const omit = <T extends object, K extends keyof T>(
	value: T,
	keys: K | K[]
): Omit<T, K> => {
	const next = { ...value }
	const keyList = Array.isArray(keys) ? keys : [keys]
	keyList.forEach(key => {
		delete next[key]
	})
	return next
}

/** Converts a camelCase or spaced string to snake_case. */
export const snakeCase = (value: string) =>
	value
		.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
		.replace(/[\s-]+/g, '_')
		.toLowerCase()
