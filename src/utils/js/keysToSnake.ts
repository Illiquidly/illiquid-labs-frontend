import { mapKeysDeep } from './mapKeysDeep'

const toSnake = (key: string) =>
	key
		.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
		.replace(/[\s-]+/g, '_')
		.toLowerCase()

/** Converts object keys to snake_case, as contracts expect them. */
export const keysToSnake = (value: unknown) => mapKeysDeep(value, toSnake)
