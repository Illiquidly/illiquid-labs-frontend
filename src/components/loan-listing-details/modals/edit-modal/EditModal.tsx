import React from 'react'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import { FormProvider, Resolver, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { TextAreaField, TextInputField, TokenInputField } from 'components/form'
import { ModalLayoutContainer } from 'components/layout'

import { LoanDetailsStepSchema } from 'constants/validation-schemas/loan'
import {
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	ModalActions,
} from './EditModal.styled'
import { ModalCloseButton } from 'components/listing-modals'

export interface EditModalProps {
	initialTokenAmount: string
	initialTokenName: string
	initialInterestRate: string
	initialLoanPeriod: string
	initialComment?: string
}

export interface EditModalResult {
	tokenAmount: string
	tokenName: string
	interestRate: string
	loanPeriod: string
	comment?: string
}

export interface EditModalPropsState {
	tokenAmount: string
	tokenName: string
	interestRate: string
	loanPeriod: string
	comment?: string
}

const EditModal = NiceModal.create(
	({
		initialTokenAmount,
		initialTokenName,
		initialInterestRate,
		initialLoanPeriod,
		initialComment,
	}: EditModalProps) => {
		const modal = useModal()


		const formMethods = useForm<EditModalPropsState>({
			mode: 'all',
			resolver: yupResolver(LoanDetailsStepSchema) as unknown as Resolver<EditModalPropsState>,
			defaultValues: {
				tokenAmount: initialTokenAmount,
				tokenName: initialTokenName,
				interestRate: initialInterestRate,
				loanPeriod: initialLoanPeriod,
				comment: initialComment,
			},
		})

		const {
			register,
			getValues,
			formState: { errors },
		} = formMethods

		const onSubmit = ({
			tokenAmount,
			tokenName,
			interestRate,
			loanPeriod,
			comment,
		}: EditModalPropsState) => {
			modal.resolve({
				tokenAmount,
				tokenName,
				interestRate,
				loanPeriod,
				comment,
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
										<TokenInputField
											label={"Tokens I'm interested in"}
											id='tokenAmount'
											{...register('tokenAmount')}
											fieldError={
												errors.tokenAmount &&
												errors.tokenAmount.message
											}
											error={!!errors.tokenAmount}
											placeholder={`Enter amount for ${getValues('tokenName')}`}
											tokenName={getValues('tokenName')}
										/>

										<div className='flex flex-col sm:flex-row gap-0 sm:gap-4'>
											<TextInputField
												label={"Interest rate offered"}
												id='interestRate'
												{...register('interestRate')}
												fieldError={
													errors.interestRate &&
													errors?.interestRate?.message
												}
												iconRight={<div>%</div>}
												error={!!errors.interestRate}
												placeholder={"Enter interest rate"}
											/>

											<TextInputField
												label={"Load period"}
												id='loanPeriod'
												{...register('loanPeriod')}
												fieldError={
													errors.loanPeriod &&
													errors?.loanPeriod?.message
												}
												error={!!errors.loanPeriod}
												placeholder={"Enter loan period in days"}
											/>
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
