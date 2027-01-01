import { KeyboardEvent, useEffect, useRef } from 'react'

import { useOnClickOutside } from 'hooks/react/useOnClickOutside'

interface DialogOptions {
	isOpen: boolean
	onClose: () => void
	/** Whether Escape and clicks outside close the dialog. */
	isDismissible: boolean
}

/** Closing, focus and scroll lock of an open dialog. */
export const useDialog = ({
	isOpen,
	onClose,
	isDismissible,
}: DialogOptions) => {
	const containerRef = useRef<HTMLDivElement>(null)

	const dismiss = () => {
		if (isDismissible) {
			onClose()
		}
	}

	const handleKeyDown = (event: KeyboardEvent) => {
		if (event.key === 'Escape') {
			event.stopPropagation()
			dismiss()
		}
	}

	useOnClickOutside(containerRef, dismiss)

	useEffect(() => {
		if (!isOpen) {
			return
		}

		const previousOverflow = document.body.style.overflow
		document.body.style.overflow = 'hidden'

		return () => {
			document.body.style.overflow = previousOverflow
		}
	}, [isOpen])

	useEffect(() => {
		const container = containerRef.current

		if (!isOpen || !container) {
			return
		}

		const previousFocus = document.activeElement

		// Keeps focus on a field that took it while mounting.
		if (!container.contains(previousFocus)) {
			container.focus({ preventScroll: true })
		}

		return () => {
			// Another dialog may have opened and taken the focus in the meantime.
			const isFocusLost = document.activeElement === document.body

			if (isFocusLost && previousFocus instanceof HTMLElement) {
				previousFocus.focus({ preventScroll: true })
			}
		}
	}, [isOpen])

	return { containerRef, handleKeyDown }
}
