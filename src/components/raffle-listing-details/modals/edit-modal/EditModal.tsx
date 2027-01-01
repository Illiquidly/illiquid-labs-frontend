import React from 'react'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import { FormProvider, Resolver, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { TextAreaField, TextInputField, TokenInputField } from 'components/form'
import { ModalLayoutContainer } from 'components/layout'

import { RaffleDetailsStepSchema } from 'constants/validation-schemas/raffle'
import { DatePickerField } from 'components/form/fields/date-picker-field'
import { TimePickerField } from 'components/form/fields/time-picker-field'
import {
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	ModalActions,
} from './EditModal.styled'
import { ModalCloseButton } from 'components/listing-modals'
import { addDays, startOfDay } from 'utils/js/date'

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


		const formMethods = useForm<EditModalPropsState>({
			mode: 'all',
			resolver: yupResolver(RaffleDetailsStepSchema) as unknown as Resolver<EditModalPropsState>,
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
								{"Edit listing"}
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
													label={"End date"}
													id='endDate'
													value={getValues('endDate')}
													onChange={([date]) =>
														setValue('endDate', date, {
															shouldValidate: true,
														})
													}
													minDate={startOfDay(addDays(new Date(), 1))}
													fieldError={
														errors.endDate && errors?.endDate?.message
													}
													error={!!errors.endDate}
													placeholder={"DD/MM/YY"}
												/>

												<TimePickerField
													id='endTime'
													label={"End time"}
													help={"Time in local timezone"}
													value={getValues('endTime')}
													onChange={([date]) =>
														setValue('endTime', date, {
															shouldValidate: true,
														})
													}
													fieldError={
														errors.endTime && errors?.endTime?.message
													}
													error={!!errors.endTime}
													placeholder={"Enter time"}
												/>
											</div>
											<div className='flex flex-row sm:flex-col'>
												<TextInputField
													label={"Ticket supply"}
													id='ticketSupply'
													{...register('ticketSupply')}
													fieldError={
														errors.ticketSupply &&
														errors?.ticketSupply?.message
													}
													error={!!errors.ticketSupply}
													placeholder={"Enter ticket"}
												/>
												<TokenInputField
													label={"Ticket price"}
													id='ticketPrice'
													{...register('ticketPrice')}
													fieldError={
														errors.ticketPrice &&
														errors.ticketPrice.message
													}
													error={!!errors.ticketPrice}
													placeholder={`Enter amount of ${getValues('ticketPriceCurrency')} per ticket`}
													tokenName={getValues('ticketPriceCurrency')}
												/>
											</div>
										</div>

										<TextAreaField
											label={"Write a comment"}
											id='comment'
											style={{ height: '128px' }}
											{...register('comment')}
											placeholder={"Write a comment"}
										/>
										<ModalActions>
											<Button variant='secondary' fullWidth onClick={modal.remove}>
												{"Discard Changes"}
											</Button>
											<Button variant='gradient' fullWidth type='submit'>
												{"Update Listing"}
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
