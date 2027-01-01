import { useEffect, useState } from 'react'

/** Returns `value` after it has stayed unchanged for `delayMs`. */
export default function useDebouncedValue<T>(value: T, delayMs: number) {
	const [debouncedValue, setDebouncedValue] = useState(value)

	useEffect(() => {
		const timeoutId = window.setTimeout(() => {
			setDebouncedValue(value)
		}, delayMs)

		return () => {
			window.clearTimeout(timeoutId)
		}
	}, [value, delayMs])

	return debouncedValue
}
