import { ReactNode } from 'react'

import { cn } from 'utils/cn'

interface Props {
	/** Width from the `sm` breakpoint up. Below it the popup spans the screen. */
	className: string
	onClose: () => void
	children: ReactNode
}

/** Popup below a header button. A click anywhere else closes it. */
export const HeaderPopup = ({ className, onClose, children }: Props) => (
	<>
		<div
			className={cn(
				'fixed left-0 right-0 top-[72px] z-header-popup mx-4 sm:absolute sm:left-auto sm:right-auto sm:top-auto sm:mx-0 sm:mt-1',
				className,
			)}
		>
			{children}
		</div>
		<div onClick={onClose} className='fixed inset-0 z-header-popup-bg' />
	</>
)
