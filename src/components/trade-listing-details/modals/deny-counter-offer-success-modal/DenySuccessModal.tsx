import React from 'react'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import * as ROUTES from 'constants/routes'
import { useRouter } from 'next/router'
import { CounterTrade } from 'services/api/counterTradesService'
import getShortText from 'utils/js/getShortText'
import { ModalLayoutContainer } from 'components/layout'
import {
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	Title,
	Subtitle,
} from './DenySuccessModal.styled'

export interface DenySuccessModalProps {
	counterTrade: CounterTrade
}
const DenySuccessModal = NiceModal.create(
	({ counterTrade }: DenySuccessModalProps) => {
		const modal = useModal()

		const router = useRouter()

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								{'Offer denial sent'}
								<button
									type='button'
									className='inline-flex items-center justify-center rounded-full bg-dark500 p-1'
									onClick={modal.remove}
								>
									<ModalCloseIcon />
								</button>
							</ModalHeader>
							<ModalBody>
								<div>
									<Title>
										{`${getShortText(counterTrade?.tradeInfo?.owner ?? '', 8)} has been notified that you’ve denied their offer. `}
									</Title>
									<Subtitle>
										{'They may follow-up with another counter, so keep your eyes peeled!'}
									</Subtitle>
								</div>
								<div className='mt-6 flex justify-between gap-3'>
									<Button
										variant='secondary'
										fullWidth
										onClick={() => {
											router.push(ROUTES.TRADE_CREATE_LISTING)
											modal.remove()
										}}
									>
										{'View All Listings'}
									</Button>
									<Button
										variant='gradient'
										fullWidth
										onClick={() => {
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
export default DenySuccessModal
