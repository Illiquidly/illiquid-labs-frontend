import { CSSProperties, useLayoutEffect, useState } from 'react'

interface AnchoredDropdownOptions {
	offset?: number
	matchWidth?: boolean
}

/** Positions a dropdown under its reference element. */
export function useAnchoredDropdown(
	reference: HTMLElement | null,
	floating: HTMLElement | null,
	{ offset = 6, matchWidth = true }: AnchoredDropdownOptions = {},
) {
	const [style, setStyle] = useState<CSSProperties>({
		position: 'fixed',
		top: 0,
		left: 0,
		zIndex: 3000,
	})

	useLayoutEffect(() => {
		if (!reference || !floating) {
			return
		}

		const update = () => {
			const rect = reference.getBoundingClientRect()
			setStyle({
				position: 'fixed',
				top: rect.bottom + offset,
				left: rect.left,
				minWidth: matchWidth ? rect.width : undefined,
				zIndex: 3000,
			})
		}

		update()
		window.addEventListener('resize', update)
		window.addEventListener('scroll', update, true)
		return () => {
			window.removeEventListener('resize', update)
			window.removeEventListener('scroll', update, true)
		}
	}, [reference, floating, offset, matchWidth])

	return style
}
