import React from 'react'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon } from 'assets/icons/modal'

import {
	Button,
	Modal,
	RadioInputGroupProvider,
	RadioCardInput as RadioCard,
} from 'components/ui'

import { FormProvider, useForm } from 'react-hook-form'
import getShortText from 'utils/js/getShortText'
import { ModalLayoutContainer } from 'components/layout'

import { TextAreaField } from 'components/form'
import { Loan } from 'services/api/loansService'
import {
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	Title,
	Subtitle,
	RadioText,
} from './FundLoanModal.styled'
import { ModalCloseButton } from 'components/listing-modals'

export interface FundLoanOfferModalProps {
	loan: Loan
}

export interface FundLoanOfferModalResult {
	comment: string
}
export interface FundLoanOfferModalState {
	comment: string
}

enum CONFIRM_STATUS_TYPE {
	DEFAULT = '0',
	CONFIRMED = '1',
}

const FundLoanOfferModal = NiceModal.create(
	({ loan }: FundLoanOfferModalProps) => {
		const modal = useModal()

		const [confirmStatus, setConfirmStatus] = React.useState(
			CONFIRM_STATUS_TYPE.DEFAULT,
		)

		const formMethods = useForm<FundLoanOfferModalState>({
			mode: 'all',
			defaultValues: {
				comment: '',
			},
		})

		const { register } = formMethods

		const onSubmit = ({ comment }) => {
			modal.resolve({
				comment,
			} as FundLoanOfferModalResult)
			modal.remove()
		}

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								{'Fund Loan Listing'}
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
													{`Are you sure you’d like to fund listing from ${getShortText(loan?.borrower ?? '', 8)} ?`}
												</Title>
												<Subtitle>
													{'Feel free to send include a message. How exciting!'}
												</Subtitle>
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
														{'Yes, I’m absolutely sure. Fund this listing!'}
													</RadioText>
												</RadioCard>
											</RadioInputGroupProvider>

											<div className='flex flex-col'>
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
													disabled={confirmStatus === CONFIRM_STATUS_TYPE.DEFAULT}
													fullWidth
													type='submit'
												>
													{'Fund Loan'}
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
export default FundLoanOfferModal
