import NiceModal, { useModal } from '@ebay/nice-modal-react'
import { useRouter } from 'next/navigation'

import { ModalSuccessCircleIcon } from 'assets/icons/modal/ModalSuccessCircleIcon'
import { Button } from 'components/ui/button/Button'
import { DialogFrame } from './DialogFrame'
import { ModalHeading } from './ModalHeading'

interface MessageAction {
	label: string
	/** Page to open. Without it the button only closes the dialog. */
	href?: string
}

interface Props {
	title: string
	message: string
	details?: string
	secondaryAction: MessageAction
	primaryAction: MessageAction
}

/** Confirms that something succeeded and offers two ways to continue. */
const MessageModal = NiceModal.create(
	({ title, message, details, secondaryAction, primaryAction }: Props) => {
		const modal = useModal()
		const router = useRouter()

		const actions = [
			{ variant: 'secondary', action: secondaryAction },
			{ variant: 'gradient', action: primaryAction },
		] as const

		const handleAction = ({ href }: MessageAction) => {
			if (href) {
				router.push(href)
			}

			modal.remove()
		}

		return (
			<DialogFrame title={title}>
				<ModalHeading
					icon={<ModalSuccessCircleIcon />}
					title={message}
					details={details}
				/>
				<div className='mt-6 flex justify-between gap-3'>
					{actions.map(({ variant, action }) => (
						<Button
							key={variant}
							variant={variant}
							fullWidth
							onClick={() => handleAction(action)}
						>
							{action.label}
						</Button>
					))}
				</div>
			</DialogFrame>
		)
	},
)

export default MessageModal
