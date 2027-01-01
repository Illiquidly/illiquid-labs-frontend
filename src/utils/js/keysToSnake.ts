import { snakeCase } from 'utils/js/collections'

const isObject = (value: unknown): value is Record<string, unknown> =>
	value === Object(value) && !Array.isArray(value) && typeof value !== 'function'

/** Recursively converts object keys to snake_case. */
export function keysToSnake<T = unknown>(value: unknown): T {
	if (isObject(value)) {
		const snakeCaseObject: Record<string, unknown> = {}

		Object.keys(value).forEach(key => {
			snakeCaseObject[snakeCase(key)] = keysToSnake(value[key])
		})

		return snakeCaseObject as T
	}

	if (Array.isArray(value)) {
		return value.map(item => keysToSnake(item)) as T
	}

	return value as T
}
