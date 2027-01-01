import React from 'react'
import { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon, ModalErrorCircleIcon } from 'assets/icons/modal'

import {
	Button,
	Modal,
	RadioCardInput as RadioCard,
	RadioInputGroupProvider,
} from 'components/ui'

import { ModalLayoutContainer } from 'components/layout'
import {
	ModalActions,
	ModalBodySpaced,
	ModalCloseButton,
	ModalContainer,
	ModalContent,
	ModalHeader,
	RadioText,
	Subtitle,
	Title,
} from 'components/listing-modals'

/** Listing types that share the remove confirmation modal. */
export type RemoveListingType =
	| 'trade-listings'
	| 'loan-listings'
	| 'raffle-listings'

const REMOVE_LISTING_COPY = {
	'trade-listings': {
		title: 'Remove listing',
		question: 'Are you sure you’d like to remove this listing?',
		answer:
			'This action cannot be undone and you will lose any current counter offers! To proceed with the removal, make a selection below.',
		radioText: 'Yes, I’m absolutely sure. Please remove my listing!',
		backToListing: 'Back to Listing',
		removeListing: 'Remove Listing',
	},
	'loan-listings': {
		title: 'Remove listing',
		question: 'Are you sure you’d like to remove this listing?',
		answer:
			'This action cannot be undone and you will lose any current counter offers! To proceed with the removal, make a selection below.',
		radioText: 'Yes, I’m absolutely sure. Please remove my listing!',
		backToListing: 'Back to Listing',
		removeListing: 'Remove Listing',
	},
	'raffle-listings': {
		title: 'Remove listing',
		question: 'Are you sure you’d like to remove this listing?',
		answer: 'To proceed with the removal, make a selection below.',
		radioText: 'Yes, I’m absolutely sure. Please remove my listing!',
		backToListing: 'Back to Listing',
		removeListing: 'Remove Listing',
	},
} as const

/** Props for the shared remove-listing confirmation modal. */
export interface RemoveListingModalProps {
	listingType: RemoveListingType
	onRemove: () => void
}

enum CONFIRM_STATUS_TYPE {
	DEFAULT = '0',
	CONFIRMED = '1',
}

/** Shared confirmation UI for removing a published listing. */
export const RemoveListingModal = ({
	listingType,
	onRemove,
}: RemoveListingModalProps) => {
	const [confirmStatus, setConfirmStatus] = React.useState(
		CONFIRM_STATUS_TYPE.DEFAULT
	)
	const modal = useModal()
	const copy = REMOVE_LISTING_COPY[listingType]

	return (
		<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
			<ModalContainer>
				<ModalLayoutContainer>
					<ModalContent>
						<ModalHeader>
							{copy.title}
							<ModalCloseButton onClick={modal.remove}>
								<ModalCloseIcon />
							</ModalCloseButton>
						</ModalHeader>
						<ModalBodySpaced>
							<ModalBodySpaced>
								<div className='flex gap-2'>
									<div className='h-8 w-8'>
										<ModalErrorCircleIcon />
									</div>
									<div className='flex flex-1 flex-col'>
										<Title>{copy.question}</Title>
										<Subtitle>{copy.answer}</Subtitle>
									</div>
								</div>
								<RadioInputGroupProvider
									name='confirmStatus'
									value={confirmStatus}
									onChange={e =>
										setConfirmStatus(e.target.value as CONFIRM_STATUS_TYPE)
									}
								>
									<RadioCard value={CONFIRM_STATUS_TYPE.CONFIRMED}>
										<RadioText>{copy.radioText}</RadioText>
									</RadioCard>
								</RadioInputGroupProvider>
								<ModalActions>
									<Button variant='secondary' fullWidth onClick={modal.remove}>
										{copy.backToListing}
									</Button>
									<Button
										variant='destructive'
										fullWidth
										disabled={confirmStatus === CONFIRM_STATUS_TYPE.DEFAULT}
										onClick={onRemove}
									>
										{copy.removeListing}
									</Button>
								</ModalActions>
							</ModalBodySpaced>
						</ModalBodySpaced>
					</ModalContent>
				</ModalLayoutContainer>
			</ModalContainer>
		</Modal>
	)
}
