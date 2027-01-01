import Image from 'next/image'
import ticketImage from 'assets/images/ticket.webp'
import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import { FormProvider, Resolver, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { ModalLayoutContainer } from 'components/layout'

import { RaffleBuyTicketSchema } from 'constants/validation-schemas/raffle'

import { TextInputField } from 'components/form'
import {
	ModalCloseButton,
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	ModalActions,
} from 'components/listing-modals'

export interface BuyTicketModalResult {
	ticketNumber: string
}

interface BuyTicketModalPropsState {
	ticketNumber: string
}

const BuyTicketModal = NiceModal.create(() => {
	const modal = useModal()

	const formMethods = useForm<BuyTicketModalPropsState>({
		mode: 'all',
		resolver: yupResolver(
			RaffleBuyTicketSchema,
		) as unknown as Resolver<BuyTicketModalPropsState>,
		defaultValues: {
			ticketNumber: '',
		},
	})

	const {
		register,
		formState: { errors, isValid },
	} = formMethods

	const onSubmit = ({ ticketNumber }: BuyTicketModalPropsState) => {
		modal.resolve({
			ticketNumber,
		} as BuyTicketModalResult)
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
							<div>{''}</div>
							<ModalCloseButton onClick={modal.remove}>
								<ModalCloseIcon />
							</ModalCloseButton>
						</ModalHeader>
						<FormProvider {...formMethods}>
							<form onSubmit={formMethods.handleSubmit(onSubmit)}>
								<ModalBody>
									<div className='flex gap-2'>
										<div>
											<Image
												src={ticketImage}
												width={56}
												height={57}
												alt=''
												className='h-[57px] w-[56px] object-contain'
											/>
										</div>
										<div>
											<p className='font-semibold text-base leading-7 m-0 mb-1'>
												Selecting amount of tickets
											</p>
											<p className='font-heebo font-normal text-sm leading-5 m-0 text-gray700'>
												Feel free to add amount of tickets you want
											</p>
										</div>
									</div>
									<div className='flex mt-3 flex-col'>
										<TextInputField
											label='Amount of tickets'
											id='ticketNumber'
											{...register('ticketNumber')}
											fieldError={errors.ticketNumber && errors.ticketNumber.message}
											error={!!errors.ticketNumber}
											placeholder='Enter amount'
										/>
									</div>

									<ModalActions>
										<Button
											disabled={!isValid}
											variant='gradient'
											fullWidth
											type='submit'
										>
											Preview Purchase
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
})
export default BuyTicketModal
