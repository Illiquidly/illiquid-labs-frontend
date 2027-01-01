import React from 'react'
import { useTranslation } from 'next-i18next/pages'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon } from 'assets/icons/modal'

import {
	Button,
	Modal,
	RadioCardInput,
	RadioInputGroupProvider,
} from 'components/ui'

import { CounterTrade } from 'services/api/counterTradesService'
import { FormProvider, useForm } from 'react-hook-form'
import getShortText from 'utils/js/getShortText'
import { ModalLayoutContainer } from 'components/layout'
import { TextAreaField } from 'components/form'
import {
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	RadioText,
	Title,
	Subtitle,
} from './DenyCounterOfferModal.styled'
import { ModalCloseButton } from 'components/listing-modals'

export interface DenyCounterOfferModalProps {
	counterTrade: CounterTrade
}

enum CONFIRM_STATUS_TYPE {
	DEFAULT = '0',
	CONFIRMED = '1',
}

export interface DenyCounterOfferModalResult {
	comment: string
}
export interface DenyCounterOfferModalState {
	confirmStatusType: CONFIRM_STATUS_TYPE
	comment: string
}

const DenyCounterOfferModal = NiceModal.create(
	({ counterTrade }: DenyCounterOfferModalProps) => {
		const modal = useModal()

		const { t } = useTranslation(['common', 'trade-listings'])


		const formMethods = useForm<DenyCounterOfferModalState>({
			mode: 'all',
			defaultValues: {
				confirmStatusType: CONFIRM_STATUS_TYPE.DEFAULT,
				comment: '',
			},
		})

		const { register, setValue, watch } = formMethods

		const onSubmit = ({ comment }) => {
			modal.resolve({
				comment,
			} as DenyCounterOfferModalResult)
			modal.remove()
		}

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								{t('trade-listings:deny-counter-offer-modal.title')}
								<ModalCloseButton onClick={modal.remove}>
								<ModalCloseIcon />
							</ModalCloseButton>
							</ModalHeader>
							<ModalBody>
								<FormProvider {...formMethods}>
									<form onSubmit={formMethods.handleSubmit(onSubmit)}>
										<div className='flex flex-col gap-6'>
											<div className='flex flex-col'>
												<Title>
													{t('trade-listings:deny-counter-offer-modal.question', {
														username: getShortText(counterTrade?.tradeInfo.owner ?? '', 8),
													})}
												</Title>
												<Subtitle>
													{t('trade-listings:deny-counter-offer-modal.note')}
												</Subtitle>
											</div>
											<div className='flex'>
												<RadioInputGroupProvider
													name='confirmStatusType'
													value={watch('confirmStatusType')}
													onChange={e =>
														setValue(
															'confirmStatusType',
															e.target.value as CONFIRM_STATUS_TYPE
														)
													}
												>
													<RadioCardInput value={CONFIRM_STATUS_TYPE.CONFIRMED}>
														<RadioText>
															{t('trade-listings:deny-counter-offer-modal.radio-text')}
														</RadioText>
													</RadioCardInput>
												</RadioInputGroupProvider>
											</div>

											<div className='flex'>
												<TextAreaField
													label={t('trade-listings:deny-counter-offer-modal:send-message')}
													id='comment'
													style={{ height: '128px' }}
													{...register('comment')}
													placeholder={t(
														'trade-listings:deny-counter-offer-modal:enter-text'
													)}
												/>
											</div>
											<div className='flex gap-3 mt-6'>
												<Button onClick={modal.remove} variant='secondary' fullWidth>
													{t('trade-listings:deny-counter-offer-modal.back-to-listing')}
												</Button>
												<Button
													variant='gradient'
													fullWidth
													disabled={
														watch('confirmStatusType') === CONFIRM_STATUS_TYPE.DEFAULT
													}
													type='submit'
												>
													{t('trade-listings:deny-counter-offer-modal.deny-offer')}
												</Button>
											</div>
										</div>
									</form>
								</FormProvider>
							</ModalBody>
						</ModalContent>
					</ModalLayoutContainer>
				</ModalContainer>
			</Modal>
		)
	}
)
export default DenyCounterOfferModal
