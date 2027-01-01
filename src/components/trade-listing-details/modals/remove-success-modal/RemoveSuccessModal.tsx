import React from 'react'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon, ModalSuccessCircleIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import * as ROUTES from 'constants/routes'
import { useRouter } from 'next/router'
import { ModalLayoutContainer } from 'components/layout'
import {
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	Title,
	Subtitle,
} from './RemoveSuccessModal.styled'

const RemoveSuccessModal = NiceModal.create(
	(_props: { tradeId?: string | number }) => {
		const modal = useModal()

		const router = useRouter()

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								{"Remove listing"}
								<button
									type='button'
									className='inline-flex items-center justify-center rounded-[32px] bg-dark500 p-1'
									onClick={modal.remove}
								>
									<ModalCloseIcon />
								</button>
							</ModalHeader>
							<ModalBody>
								<div className='flex gap-2'>
									<div className='h-8 w-8'>
										<ModalSuccessCircleIcon />
									</div>
									<div>
										<Title>{"Your listing has been successfully removed!"}</Title>
										<Subtitle>
											{"Feel free to create another listing at any time"}
										</Subtitle>
									</div>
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
										{"Create New Listing"}
									</Button>
									<Button
										variant='gradient'
										fullWidth
										onClick={() => {
											router.push(ROUTES.DASHBOARD)
											modal.remove()
										}}
									>
										{"Go to Dashboard"}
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
export default RemoveSuccessModal
