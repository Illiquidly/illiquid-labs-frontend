import { ModalCloseIcon } from 'assets/icons/modal/ModalCloseIcon'
import { cn } from 'utils/cn'

interface Props {
	/** Size and background. */
	className: string
	/** Color of the circle behind the cross, over the background. */
	iconFill?: string
	onClick: () => void
}

/** Round close button of a dialog. */
export const CloseButton = ({
	className,
	iconFill = 'none',
	onClick,
}: Props) => (
	<button
		type='button'
		aria-label='Close'
		className={cn(
			'inline-flex shrink-0 items-center justify-center rounded-full',
			className,
		)}
		onClick={onClick}
	>
		<ModalCloseIcon fill={iconFill} />
	</button>
)
