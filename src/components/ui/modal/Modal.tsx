import React, { useEffect, useRef } from 'react'
import { useOnClickOutside } from 'hooks/react/useOnClickOutside'
import { cn } from 'utils/cn'

export interface ModalProps {
	isOpen: boolean
	children: React.ReactNode
	isOverHeader?: boolean
	onCloseModal: () => void
	disableDismissOnOutsideClick?: boolean
}

const Modal: React.FunctionComponent<ModalProps> = ({
	isOpen = false,
	onCloseModal,
	children,
	isOverHeader,
	disableDismissOnOutsideClick = false,
}) => {
	const containerRef = useRef(null)
	useOnClickOutside(containerRef, () =>
		disableDismissOnOutsideClick ? {} : onCloseModal(),
	)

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

	if (!isOpen) {
		return null
	}

	return (
		<div className='block z-modal w-full h-full fixed inset-0'>
			<div
				ref={containerRef}
				className={cn(
					'absolute w-full h-full left-0 right-0 overflow-auto bottom-0',
					isOverHeader ? 'top-0' : 'top-[80px]',
				)}
			>
				{children}
			</div>
		</div>
	)
}

export default Modal
