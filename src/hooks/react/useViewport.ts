import { useMemo } from 'react'
import useWindowSize from 'hooks/react/useWindowSize'
import { BREAKPOINTS } from 'constants/breakpoints'

export type Viewport = {
	width: number
	isMobile: boolean
	isTablet: boolean
}

/** Reads the current window width and maps it onto the app breakpoints. */
export default function useViewport(): Viewport {
	const { width } = useWindowSize()

	return useMemo(
		() => ({
			width,
			isMobile: width <= BREAKPOINTS.mobile,
			isTablet: width <= BREAKPOINTS.tablet,
		}),
		[width],
	)
}
