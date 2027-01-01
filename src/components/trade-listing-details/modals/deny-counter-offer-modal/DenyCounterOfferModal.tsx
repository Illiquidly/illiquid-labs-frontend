import React from 'react'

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
								{'Deny counter offer'}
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
													{`Are you sure you’d like to deny the offer from ${getShortText(counterTrade?.tradeInfo.owner ?? '', 8)} ?`}
												</Title>
												<Subtitle>
													{
														'If you’d like the user to revise their offer, include a message below. They’ll be notified and be able to submit a new offer.'
													}
												</Subtitle>
											</div>
											<div className='flex'>
												<RadioInputGroupProvider
													name='confirmStatusType'
													value={watch('confirmStatusType')}
													onChange={e =>
														setValue(
															'confirmStatusType',
															e.target.value as CONFIRM_STATUS_TYPE,
														)
													}
												>
													<RadioCardInput value={CONFIRM_STATUS_TYPE.CONFIRMED}>
														<RadioText>
															{'Yes, I’m sure I’d like to deny the offer'}
														</RadioText>
													</RadioCardInput>
												</RadioInputGroupProvider>
											</div>

											<div className='flex'>
												<TextAreaField
													label={'Send Message'}
													id='comment'
													style={{ height: '128px' }}
													{...register('comment')}
													placeholder={'Enter text'}
												/>
											</div>
											<div className='flex gap-3 mt-6'>
												<Button onClick={modal.remove} variant='secondary' fullWidth>
													{'Back to Listing'}
												</Button>
												<Button
													variant='gradient'
													fullWidth
													disabled={
														watch('confirmStatusType') === CONFIRM_STATUS_TYPE.DEFAULT
													}
													type='submit'
												>
													{'Deny Offer'}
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
	},
)
export default DenyCounterOfferModal
