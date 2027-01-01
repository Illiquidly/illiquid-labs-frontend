import { useModal } from '@ebay/nice-modal-react'
import { ReactNode } from 'react'

import { cn } from 'utils/cn'
import { CloseButton } from './CloseButton'
import { LargeTitle } from './LargeTitle'
import { Modal } from './Modal'

const STYLE_BY_VARIANT = {
	listing: {
		panel: 'bg-dark400',
		closeButton: 'size-8 bg-dark500',
	},
	account: {
		panel: 'bg-dark300',
		closeButton: 'size-10 bg-dark500',
	},
}

interface TitleBarProps {
	title: string
	variant: keyof typeof STYLE_BY_VARIANT
	onClose: () => void
}

const TitleBar = ({ title, variant, onClose }: TitleBarProps) => (
	<div className='flex h-[59px] items-center justify-between border-b border-solid border-dark500 bg-dark200 px-3 text-base font-semibold leading-5'>
		<span>{title}</span>
		<CloseButton
			className={STYLE_BY_VARIANT[variant].closeButton}
			onClick={onClose}
		/>
	</div>
)

interface Props {
	title: string
	/** Name for screen readers. Only needed when it can't be the title. */
	label?: string
	children: ReactNode
	/** `account` is for the wallet and profile dialogs, `listing` for all others. */
	variant?: keyof typeof STYLE_BY_VARIANT
	/** Large title inside the dialog, instead of a title bar. */
	hasLargeTitle?: boolean
	/** Set on forms, so a stray click doesn't throw away what was typed. */
	disableDismissOnOutsideClick?: boolean
}

/** Centered panel with a title and close button. */
export const DialogFrame = ({
	title,
	label = title,
	children,
	variant = 'listing',
	hasLargeTitle = false,
	disableDismissOnOutsideClick,
}: Props) => {
	const { remove: close } = useModal()

	return (
		<Modal
			label={label}
			disableDismissOnOutsideClick={disableDismissOnOutsideClick}
		>
			<div className='flex min-h-full w-full rounded-modal bg-black/70'>
				<div className='relative mx-auto w-full max-w-[668px] p-4 sm:p-8 lg:p-4'>
					<div
						className={cn(
							'relative mt-20 flex flex-col overflow-hidden rounded-modal border border-solid border-transparent',
							STYLE_BY_VARIANT[variant].panel,
						)}
					>
						{!hasLargeTitle && (
							<TitleBar title={title} variant={variant} onClose={close} />
						)}
						<div className='flex flex-1 flex-col gap-6 overflow-auto px-3 py-6'>
							{hasLargeTitle && <LargeTitle title={title} onClose={close} />}
							{children}
						</div>
					</div>
				</div>
			</div>
		</Modal>
	)
}
