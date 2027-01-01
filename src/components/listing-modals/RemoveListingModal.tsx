import React from 'react'
import { useTranslation } from 'next-i18next/pages'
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

/** Translation namespaces used by listing remove confirmation modals. */
export type RemoveListingTranslationNamespace =
	| 'trade-listings'
	| 'loan-listings'
	| 'raffle-listings'

/** Props for the shared remove-listing confirmation modal. */
export interface RemoveListingModalProps {
	translationNamespace: RemoveListingTranslationNamespace
	onRemove: () => void
}

enum CONFIRM_STATUS_TYPE {
	DEFAULT = '0',
	CONFIRMED = '1',
}

/** Shared confirmation UI for removing a published listing. */
export const RemoveListingModal = ({
	translationNamespace,
	onRemove,
}: RemoveListingModalProps) => {
	const [confirmStatus, setConfirmStatus] = React.useState(
		CONFIRM_STATUS_TYPE.DEFAULT
	)
	const modal = useModal()
	const { t } = useTranslation(['common', translationNamespace])

	return (
		<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
			<ModalContainer>
				<ModalLayoutContainer>
					<ModalContent>
						<ModalHeader>
							{t(`${translationNamespace}:remove-modal.title`)}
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
										<Title>
											{t(`${translationNamespace}:remove-modal.question`)}
										</Title>
										<Subtitle>
											{t(`${translationNamespace}:remove-modal.answer`)}
										</Subtitle>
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
										<RadioText>
											{t(`${translationNamespace}:remove-modal.radio-text`)}
										</RadioText>
									</RadioCard>
								</RadioInputGroupProvider>
								<ModalActions>
									<Button variant='secondary' fullWidth onClick={modal.remove}>
										{t(`${translationNamespace}:remove-modal.back-to-listing`)}
									</Button>
									<Button
										variant='destructive'
										fullWidth
										disabled={confirmStatus === CONFIRM_STATUS_TYPE.DEFAULT}
										onClick={onRemove}
									>
										{t(`${translationNamespace}:remove-modal.remove-listing`)}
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
