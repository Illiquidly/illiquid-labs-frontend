import { useEffect, useState } from 'react'

/** Tracks the current window width and height. */
export default function useWindowSize() {
	const [size, setSize] = useState({
		width: typeof window === 'undefined' ? 0 : window.innerWidth,
		height: typeof window === 'undefined' ? 0 : window.innerHeight,
	})

	useEffect(() => {
		const update = () => {
			setSize({
				width: window.innerWidth,
				height: window.innerHeight,
			})
		}

		update()
		window.addEventListener('resize', update)
		return () => window.removeEventListener('resize', update)
	}, [])

	return size
}
