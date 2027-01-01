import { CSSProperties, useLayoutEffect, useState } from 'react'

const GAP_PX = 6

/** Above dialogs, which can contain dropdowns. */
const Z_INDEX = 3000

const INITIAL_STYLE: CSSProperties = {
	position: 'fixed',
	top: 0,
	left: 0,
	zIndex: Z_INDEX,
}

/** Keeps a dropdown right under its reference element, and at least as wide. */
export function useAnchoredDropdown(
	reference: HTMLElement | null,
	floating: HTMLElement | null,
) {
	const [style, setStyle] = useState(INITIAL_STYLE)

	useLayoutEffect(() => {
		if (!reference || !floating) {
			return
		}

		const update = () => {
			const { bottom, left, width } = reference.getBoundingClientRect()

			setStyle({
				position: 'fixed',
				top: bottom + GAP_PX,
				left,
				minWidth: width,
				zIndex: Z_INDEX,
			})
		}

		update()
		window.addEventListener('resize', update)
		window.addEventListener('scroll', update, true)

		return () => {
			window.removeEventListener('resize', update)
			window.removeEventListener('scroll', update, true)
		}
	}, [reference, floating])

	return style
}
