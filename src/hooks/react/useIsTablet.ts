import useViewport from './useViewport'

/** True when the viewport is at or below the tablet breakpoint. */
export default function useIsTablet() {
	const { isTablet } = useViewport()

	return isTablet
}
