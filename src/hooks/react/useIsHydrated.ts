import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** False on the server and during hydration, then true. For values only the browser knows. */
export const useIsHydrated = () =>
	useSyncExternalStore(
		subscribe,
		() => true,
		() => false,
	)
