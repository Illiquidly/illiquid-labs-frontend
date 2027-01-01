import { useState } from 'react'

/** Open state of a menu or popup in the header. */
export const usePopup = () => {
	const [isOpen, setIsOpen] = useState(false)

	return {
		isOpen,
		toggle: () => setIsOpen(!isOpen),
		close: () => setIsOpen(false),
	}
}
