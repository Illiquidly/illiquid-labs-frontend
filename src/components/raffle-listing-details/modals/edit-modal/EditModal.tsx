import React from 'react'
import { useTranslation } from 'next-i18next/pages'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import { FormProvider, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { TextAreaField, TextInputField, TokenInputField } from 'components/form'
import { ModalLayoutContainer } from 'components/layout'

import { RaffleDetailsStepSchema } from 'constants/validation-schemas/raffle'
import { DatePickerField } from 'components/form/fields/date-picker-field'
import { TimePickerField } from 'components/form/fields/time-picker-field'
import moment from 'moment'
import {
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	ModalActions,
} from './EditModal.styled'
import { ModalCloseButton } from 'components/listing-modals'

export interface EditModalProps {
	initialComment?: string
	initialEndDate?: Date
	initialEndTime?: Date
	initialTicketSupply?: string
	initialTicketPrice?: string
	initialTicketPriceCurrency?: string
}

export interface EditModalResult {
	comment?: string
	endDate?: Date
	endTime?: Date
	ticketSupply?: string
	ticketPrice?: string
	ticketPriceCurrency?: string
}

export interface EditModalPropsState {
	comment?: string
	endDate?: Date
	endTime?: Date
	ticketSupply?: string
	ticketPrice?: string
	ticketPriceCurrency?: string
}

const EditModal = NiceModal.create(
	({
		initialComment,
		initialEndDate,
		initialEndTime,
		initialTicketSupply,
		initialTicketPrice,
		initialTicketPriceCurrency,
	}: EditModalProps) => {
		const modal = useModal()

		const { t } = useTranslation(['common', 'raffle-listings'])


		const formMethods = useForm<EditModalPropsState>({
			mode: 'all',
			resolver: yupResolver(RaffleDetailsStepSchema),
			defaultValues: {
				comment: initialComment,
				endDate: initialEndDate,
				endTime: initialEndTime,
				ticketSupply: initialTicketSupply,
				ticketPrice: initialTicketPrice,
				ticketPriceCurrency: initialTicketPriceCurrency,
			},
		})

		const {
			register,
			getValues,
			setValue,
			formState: { errors },
		} = formMethods

		const onSubmit = ({
			comment,
			endDate,
			endTime,
			ticketSupply,
			ticketPrice,
			ticketPriceCurrency,
		}: EditModalPropsState) => {
			modal.resolve({
				comment,
				endDate,
				endTime,
				ticketSupply,
				ticketPrice,
				ticketPriceCurrency,
			} as EditModalResult)
			modal.remove()
		}

		return (
			<Modal
				disableDismissOnOutsideClick
				isOverHeader
				isOpen={modal.visible}
				onCloseModal={modal.remove}
			>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								{t('raffle-listings:edit-modal.title')}
								<ModalCloseButton onClick={modal.remove}>
								<ModalCloseIcon />
							</ModalCloseButton>
							</ModalHeader>
							<FormProvider {...formMethods}>
								<form onSubmit={formMethods.handleSubmit(onSubmit)}>
									<ModalBody>
										<div className='flex flex-col'>
											<div className='flex flex-col sm:flex-row gap-0 sm:gap-2'>
												<DatePickerField
													label={t('raffle-listings:edit-modal.end-date-label')}
													id='endDate'
													value={getValues('endDate')}
													onChange={([date]) =>
														setValue('endDate', date, {
															shouldValidate: true,
														})
													}
													minDate={moment().add('1', 'day').startOf('day').toDate()}
													fieldError={
														errors.endDate && t(`common:errors.${errors?.endDate?.message}`)
													}
													error={!!errors.endDate}
													placeholder={t('raffle-listings:edit-modal.enter-date')}
												/>

												<TimePickerField
													id='endTime'
													label={t('raffle-listings:edit-modal.end-time-label')}
													help={t('raffle-listings:edit-modal.end-time-help')}
													value={getValues('endTime')}
													onChange={([date]) =>
														setValue('endTime', date, {
															shouldValidate: true,
														})
													}
													fieldError={
														errors.endTime && t(`common:errors.${errors?.endTime?.message}`)
													}
													error={!!errors.endTime}
													placeholder={t('raffle-listings:edit-modal.enter-time')}
												/>
											</div>
											<div className='flex flex-row sm:flex-col'>
												<TextInputField
													label={t('raffle-listings:edit-modal.ticket-supply-label')}
													id='ticketSupply'
													{...register('ticketSupply')}
													fieldError={
														errors.ticketSupply &&
														t(`common:errors.${errors?.ticketSupply?.message}`)
													}
													error={!!errors.ticketSupply}
													placeholder={t(
														'raffle-listings:edit-modal.enter-ticket-placeholder'
													)}
												/>
												<TokenInputField
													label={t('raffle-listings:edit-modal.ticket-price-label')}
													id='ticketPrice'
													{...register('ticketPrice')}
													fieldError={
														errors.ticketPrice &&
														t(`common:errors.${errors.ticketPrice.message}`)
													}
													error={!!errors.ticketPrice}
													placeholder={t('raffle-listings:edit-modal.tokens-placeholder', {
														token: getValues('ticketPriceCurrency'),
													})}
													tokenName={getValues('ticketPriceCurrency')}
												/>
											</div>
										</div>

										<TextAreaField
											label={t('raffle-listings:edit-modal:write-comment')}
											id='comment'
											style={{ height: '128px' }}
											{...register('comment')}
											placeholder={t('raffle-listings:edit-modal:write-comment')}
										/>
										<ModalActions>
											<Button variant='secondary' fullWidth onClick={modal.remove}>
												{t('raffle-listings:edit-modal.discard-changes')}
											</Button>
											<Button variant='gradient' fullWidth type='submit'>
												{t('raffle-listings:edit-modal.update-listing')}
											</Button>
										</ModalActions>
									</ModalBody>
								</form>
							</FormProvider>
						</ModalContent>
					</ModalLayoutContainer>
				</ModalContainer>
			</Modal>
		)
	}
)
export default EditModal
