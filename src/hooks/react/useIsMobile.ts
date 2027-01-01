import useViewport from './useViewport'

/** True when the viewport is at or below the mobile breakpoint. */
export default function useIsMobile() {
	const { isMobile } = useViewport()

	return isMobile
}
