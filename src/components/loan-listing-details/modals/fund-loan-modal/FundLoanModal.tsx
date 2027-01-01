import React from 'react'
import { useTranslation } from 'next-i18next/pages'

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

		const { t } = useTranslation(['common', 'loan-listings'])

		const [confirmStatus, setConfirmStatus] = React.useState(
			CONFIRM_STATUS_TYPE.DEFAULT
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
								{t('loan-listings:fund-loan-modal.title')}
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
													{t('loan-listings:fund-loan-modal.question', {
														username: getShortText(loan?.borrower ?? '', 8),
													})}
												</Title>
												<Subtitle>{t('loan-listings:fund-loan-modal.note')}</Subtitle>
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
														{t('loan-listings:fund-loan-modal.radio-text')}
													</RadioText>
												</RadioCard>
											</RadioInputGroupProvider>

											<div className='flex flex-col'>
												<TextAreaField
													label={t('loan-listings:fund-loan-modal:send-message')}
													id='comment'
													style={{ height: '128px' }}
													{...register('comment')}
													placeholder={t('loan-listings:fund-loan-modal:enter-text')}
												/>
											</div>
											<div className='flex gap-3 mt-6'>
												<Button onClick={modal.remove} variant='secondary' fullWidth>
													{t('loan-listings:fund-loan-modal.back-to-listing')}
												</Button>
												<Button
													variant='gradient'
													disabled={confirmStatus === CONFIRM_STATUS_TYPE.DEFAULT}
													fullWidth
													type='submit'
												>
													{t('loan-listings:fund-loan-modal.accept-offer')}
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
export default FundLoanOfferModal
