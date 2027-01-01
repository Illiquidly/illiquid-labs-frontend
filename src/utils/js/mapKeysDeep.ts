const isObject = (value: unknown): value is Record<string, unknown> =>
	value === Object(value) && !Array.isArray(value) && typeof value !== 'function'

/** Renames the keys of an object and of everything inside it. */
export const mapKeysDeep = (
	value: unknown,
	mapKey: (key: string) => string,
): unknown => {
	if (Array.isArray(value)) {
		return value.map(item => mapKeysDeep(item, mapKey))
	}

	if (isObject(value)) {
		return Object.fromEntries(
			Object.entries(value).map(([key, nested]) => [
				mapKey(key),
				mapKeysDeep(nested, mapKey),
			]),
		)
	}

	return value
}
