import { useCallback, useSyncExternalStore } from 'react'

const useMediaQuery = (query: string) => {
	const subscribe = useCallback(
		(onChange: () => void) => {
			const mediaQuery = window.matchMedia(query)
			mediaQuery.addEventListener('change', onChange)

			return () => mediaQuery.removeEventListener('change', onChange)
		},
		[query],
	)

	return useSyncExternalStore(
		subscribe,
		() => window.matchMedia(query).matches,
		() => false,
	)
}

/*
 * The server can't know the viewport and answers `false`. Use Tailwind's `sm:` and
 * `md:` for anything visible on first paint, and these hooks for behaviour.
 */

/** True up to Tailwind's `sm` breakpoint. */
export const useIsMobile = () => useMediaQuery('(max-width: 680px)')

/** True up to Tailwind's `md` breakpoint. */
export const useIsTablet = () => useMediaQuery('(max-width: 1024px)')
