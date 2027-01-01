import { KeyboardEvent, useRef, useState } from 'react'

import { useAnchoredDropdown } from 'hooks/react/useAnchoredDropdown'
import { useOnClickOutside } from 'hooks/react/useOnClickOutside'

interface DropdownOptions {
	/** Opens the dropdown below this element instead of below its trigger. */
	anchor?: HTMLElement | null
	onClose?: () => void
}

/** Open state and position of a dropdown. Closes on Escape and on clicks outside. */
export const useDropdown = ({ anchor, onClose }: DropdownOptions = {}) => {
	const [isOpen, setIsOpen] = useState(false)
	const [trigger, setTrigger] = useState<HTMLElement | null>(null)
	const [dropdown, setDropdown] = useState<HTMLElement | null>(null)
	const containerRef = useRef<HTMLDivElement>(null)
	const dropdownStyle = useAnchoredDropdown(anchor ?? trigger, dropdown)

	const open = () => setIsOpen(true)

	const dismiss = () => {
		setIsOpen(false)
		onClose?.()
	}

	/** Also moves focus back, as the focused option disappears with the list. */
	const close = () => {
		dismiss()
		trigger?.focus()
	}

	const handleKeyDown = (event: KeyboardEvent) => {
		if (!isOpen || event.key !== 'Escape') {
			return
		}

		// Otherwise the dialog around the dropdown closes too.
		event.stopPropagation()
		close()
	}

	useOnClickOutside(containerRef, dismiss)

	return {
		isOpen,
		open,
		close,
		containerRef,
		handleKeyDown,
		setTrigger,
		setDropdown,
		dropdownStyle,
	}
}
