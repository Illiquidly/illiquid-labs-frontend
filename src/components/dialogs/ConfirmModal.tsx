import NiceModal from '@ebay/nice-modal-react'
import { ReactNode } from 'react'

import { FormField } from 'components/form/FormField'
import { Button } from 'components/ui/button/Button'
import { RadioGroup } from 'components/ui/RadioGroup'
import { TextArea } from 'components/ui/TextArea'
import { cn } from 'utils/cn'
import { DialogFrame } from './DialogFrame'
import { ModalHeading } from './ModalHeading'
import { useConfirmModal } from './useConfirmModal'

const CONFIRMED = 'confirmed'

interface ConfirmationProps {
	label: string
	isConfirmed: boolean
	onConfirm: () => void
}

const Confirmation = ({ label, isConfirmed, onConfirm }: ConfirmationProps) => (
	<div className='flex'>
		<RadioGroup
			variant='card'
			name='confirmation'
			value={isConfirmed ? CONFIRMED : undefined}
			onChange={onConfirm}
			options={[
				{
					value: CONFIRMED,
					label: <span className='text-sm leading-6'>{label}</span>,
				},
			]}
		/>
	</div>
)

interface CommentFieldProps {
	value: string
	onChange: (comment: string) => void
}

const CommentField = ({ value, onChange }: CommentFieldProps) => (
	<FormField id='comment' label='Send Message'>
		<TextArea
			id='comment'
			placeholder='Enter text'
			value={value}
			onChange={event => onChange(event.target.value)}
		/>
	</FormField>
)

interface ActionsProps extends Pick<
	Props,
	'link' | 'cancelLabel' | 'submitLabel' | 'submitVariant'
> {
	canSubmit: boolean
	onLeave: (href: string) => void
	onCancel: () => void
}

const Actions = ({
	link,
	cancelLabel,
	submitLabel,
	submitVariant = 'gradient',
	canSubmit,
	onLeave,
	onCancel,
}: ActionsProps) => (
	<div
		className={cn(
			'flex flex-col gap-3',
			cancelLabel && 'mt-6',
			link && 'md:mt-12 md:flex-row',
		)}
	>
		{link && (
			<Button
				className='md:mr-auto'
				variant='dark'
				onClick={() => onLeave(link.href)}
			>
				{link.label}
			</Button>
		)}
		{/* Only the red button looks lower than a bordered one, so that row has a fixed height. */}
		<div className={cn('flex gap-3', submitVariant === 'destructive' && 'h-10')}>
			{cancelLabel && (
				<Button variant='secondary' fullWidth onClick={onCancel}>
					{cancelLabel}
				</Button>
			)}
			<Button
				variant={submitVariant}
				fullWidth
				disabled={!canSubmit}
				type='submit'
			>
				{submitLabel}
			</Button>
		</div>
	</div>
)

interface Props {
	title: string
	hasLargeTitle?: boolean
	icon?: ReactNode
	message?: string
	details?: string
	/** Statement the user has to agree with first, for actions that can't be undone. */
	confirmationLabel?: string
	/** Summary of what is about to happen. */
	children?: ReactNode
	hasComment?: boolean
	/** Third button, which opens a page instead. */
	link?: { label: string; href: string }
	cancelLabel?: string
	submitLabel: string
	submitVariant?: 'gradient' | 'destructive'
}

/** Asks before doing something. Resolves with the comment, which is empty without `hasComment`. */
const ConfirmModal = NiceModal.create(
	({
		title,
		hasLargeTitle,
		icon,
		message,
		details,
		confirmationLabel,
		children,
		hasComment = false,
		link,
		cancelLabel,
		submitLabel,
		submitVariant,
	}: Props) => {
		const {
			comment,
			setComment,
			isConfirmed,
			confirm,
			handleSubmit,
			leaveTo,
			close,
		} = useConfirmModal(Boolean(confirmationLabel))

		return (
			<DialogFrame title={title} hasLargeTitle={hasLargeTitle}>
				<form className='flex flex-col gap-6' onSubmit={handleSubmit}>
					{message && <ModalHeading icon={icon} title={message} details={details} />}
					{confirmationLabel && (
						<Confirmation
							label={confirmationLabel}
							isConfirmed={isConfirmed}
							onConfirm={confirm}
						/>
					)}
					{children}
					{hasComment && <CommentField value={comment} onChange={setComment} />}
					<Actions
						link={link}
						cancelLabel={cancelLabel}
						submitLabel={submitLabel}
						submitVariant={submitVariant}
						canSubmit={isConfirmed}
						onLeave={leaveTo}
						onCancel={close}
					/>
				</form>
			</DialogFrame>
		)
	},
)

export default ConfirmModal
