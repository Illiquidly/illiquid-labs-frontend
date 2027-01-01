import { RefObject, useEffect } from 'react'

type MouseTouchEvent = MouseEvent | TouchEvent

/** Calls `handler` when a pointer event lands outside `ref`. */
export function useOnClickOutside<T extends HTMLElement = HTMLElement>(
	ref: RefObject<T | null>,
	handler: (event: MouseTouchEvent) => void,
) {
	useEffect(() => {
		const listener = (event: MouseTouchEvent) => {
			const element = ref.current

			if (!element || element.contains(event.target as Node)) {
				return
			}

			handler(event)
		}

		document.addEventListener('mousedown', listener)
		document.addEventListener('touchstart', listener)

		return () => {
			document.removeEventListener('mousedown', listener)
			document.removeEventListener('touchstart', listener)
		}
	}, [ref, handler])
}
