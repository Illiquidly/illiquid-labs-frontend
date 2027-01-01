import React from 'react'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon, ModalSuccessCircleIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import * as ROUTES from 'constants/routes'
import { useRouter } from 'next/router'
import getShortText from 'utils/js/getShortText'
import { ModalLayoutContainer } from 'components/layout'
import { Loan } from 'services/api/loansService'
import {
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	Title,
	Subtitle,
} from './SubmitLoanOfferSuccessModal.styled'
import { ModalCloseButton } from 'components/listing-modals'

export interface SubmitLoanOfferSuccessModalProps {
	loan: Loan
}

const SubmitLoanOfferSuccessModal = NiceModal.create(
	({ loan }: SubmitLoanOfferSuccessModalProps) => {
		const modal = useModal()

		const router = useRouter()

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								{'Submit counter offer'}
								<ModalCloseButton onClick={modal.remove}>
									<ModalCloseIcon />
								</ModalCloseButton>
							</ModalHeader>
							<ModalBody>
								<div className='flex gap-2'>
									<div className='min-w-[32px] min-h-[32px]'>
										<ModalSuccessCircleIcon />
									</div>
									<div>
										<Title>
											{`You’ve successfully sent ${getShortText(loan?.borrower ?? '', 8)} your offer!`}
										</Title>
										<Subtitle>
											{'We’ve sent them a message, so hang tight as they take a look.'}
										</Subtitle>
									</div>
								</div>
								<div />
								<div className='flex justify-between gap-3 mt-6'>
									<Button
										variant='secondary'
										fullWidth
										onClick={() => {
											router.push(ROUTES.LOAN_LISTINGS)
											modal.remove()
										}}
									>
										{'View All Listings'}
									</Button>
									<Button
										variant='gradient'
										fullWidth
										onClick={() => {
											router.push(
												`${ROUTES.LOAN_LISTING_DETAILS}?loanId=${loan.loanId}&borrower=${loan.borrower}`,
											)
											modal.remove()
										}}
									>
										{'Go To Listing'}
									</Button>
								</div>
							</ModalBody>
						</ModalContent>
					</ModalLayoutContainer>
				</ModalContainer>
			</Modal>
		)
	},
)
export default SubmitLoanOfferSuccessModal
