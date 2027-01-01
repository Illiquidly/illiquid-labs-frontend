const toCamel = (value: string) =>
	value.replace(/([-_][a-z])/gi, match =>
		match.toUpperCase().replace('-', '').replace('_', ''),
	)

const isObject = (value: unknown): value is Record<string, unknown> =>
	value === Object(value) && !Array.isArray(value) && typeof value !== 'function'

/** Recursively converts object keys from snake/kebab case to camelCase. */
export function keysToCamel<T = unknown>(value: unknown): T {
	if (isObject(value)) {
		const camelCaseObject: Record<string, unknown> = {}

		Object.keys(value).forEach(key => {
			camelCaseObject[toCamel(key)] = keysToCamel(value[key])
		})

		return camelCaseObject as T
	}

	if (Array.isArray(value)) {
		return value.map(item => keysToCamel(item)) as T
	}

	return value as T
}
