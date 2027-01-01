import { useModal } from '@ebay/nice-modal-react'
import { ReactNode } from 'react'

import { useDialog } from './useDialog'

interface Props {
	/** Name of the dialog for screen readers. */
	label: string
	children: ReactNode
	/** Also turns off closing with Escape, which would lose typed input just the same. */
	disableDismissOnOutsideClick?: boolean
}

/** Layer over the whole app that every dialog opens in. */
export const Modal = ({
	label,
	children,
	disableDismissOnOutsideClick = false,
}: Props) => {
	const modal = useModal()
	const { containerRef, handleKeyDown } = useDialog({
		isOpen: modal.visible,
		onClose: modal.remove,
		isDismissible: !disableDismissOnOutsideClick,
	})

	if (!modal.visible) {
		return null
	}

	return (
		<div className='block z-modal w-full h-full fixed inset-0'>
			<div
				ref={containerRef}
				role='dialog'
				aria-modal
				aria-label={label}
				tabIndex={-1}
				className='absolute w-full h-full left-0 right-0 overflow-auto bottom-0 outline-none top-0'
				onKeyDown={handleKeyDown}
			>
				{children}
			</div>
		</div>
	)
}
