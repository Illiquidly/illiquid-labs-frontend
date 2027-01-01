import { RefObject, useCallback, useLayoutEffect, useState } from 'react'
import { noop } from 'utils/js/noop'

type UseIsOverflow = [boolean, () => void]

/** Tracks whether `ref` currently overflows its box. */
export const useIsOverflow = (
	ref: RefObject<HTMLElement | null>,
	callback: (hasOverflow: boolean) => void = noop,
): UseIsOverflow => {
	const [isOverflow, setIsOverflow] = useState(false)

	const trigger = useCallback(() => {
		const element = ref.current

		if (!element) {
			return
		}

		const hasOverflow =
			element.scrollHeight > element.clientHeight ||
			element.scrollWidth > element.clientWidth

		setIsOverflow(hasOverflow)
		callback(hasOverflow)
	}, [ref, callback])

	useLayoutEffect(() => {
		trigger()
	}, [trigger])

	return [isOverflow, trigger]
}
