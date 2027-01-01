import { ModalErrorCircleIcon } from 'assets/icons/modal/ModalErrorCircleIcon'
import { ConfirmModal, MessageModal } from 'components/dialogs/lazyModals'
import { openModal } from 'components/dialogs/openModal'
import { DASHBOARD } from 'constants/routes'

interface RemoveOptions {
	/** What the owner loses by removing the listing. */
	consequence?: string
	/** Sends the transaction that removes the listing. */
	remove: () => Promise<unknown>
	createHref: string
}

/** Confirms, removes and reports back. The same for trades, loans and raffles. */
export const removeListing = async ({
	consequence = '',
	remove,
	createHref,
}: RemoveOptions) => {
	await openModal(ConfirmModal, {
		title: 'Remove listing',
		icon: <ModalErrorCircleIcon />,
		message: 'Are you sure you’d like to remove this listing?',
		details:
			`${consequence} To proceed with the removal, make a selection below.`.trim(),
		confirmationLabel: 'Yes, I’m absolutely sure. Please remove my listing!',
		cancelLabel: 'Back to Listing',
		submitLabel: 'Remove Listing',
		submitVariant: 'destructive',
	})
	await remove()

	openModal(MessageModal, {
		title: 'Remove listing',
		message: 'Your listing has been successfully removed!',
		details: 'Feel free to create another listing at any time',
		secondaryAction: { label: 'Create New Listing', href: createHref },
		primaryAction: { label: 'Go to Dashboard', href: DASHBOARD },
	})
}
