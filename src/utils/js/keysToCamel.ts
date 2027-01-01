import { mapKeysDeep } from './mapKeysDeep'

const toCamel = (key: string) =>
	key.replace(/[-_]([a-z])/gi, (_match, letter: string) => letter.toUpperCase())

/** Converts object keys from snake_case or kebab-case to camelCase. */
export const keysToCamel = <T = unknown>(value: unknown) =>
	mapKeysDeep(value, toCamel) as T
