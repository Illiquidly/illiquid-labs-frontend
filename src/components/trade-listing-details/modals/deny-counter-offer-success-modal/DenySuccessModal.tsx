import React from 'react'
import { useTranslation } from 'next-i18next/pages'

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

		const { t } = useTranslation(['common', 'trade-listings'])

		const router = useRouter()

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								{t('trade-listings:deny-success-modal.title')}
								<button
									type='button'
									className='inline-flex items-center justify-center rounded-[32px] bg-dark500 p-1'
									onClick={modal.remove}
								>
									<ModalCloseIcon />
								</button>
							</ModalHeader>
							<ModalBody>
								<div>
									<Title>
										{t('trade-listings:deny-success-modal.answer', {
											username: getShortText(counterTrade?.tradeInfo?.owner ?? '', 8),
										})}
									</Title>
									<Subtitle>{t('trade-listings:deny-success-modal.note')}</Subtitle>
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
										{t('trade-listings:deny-success-modal.view-all-listings')}
									</Button>
									<Button
										variant='gradient'
										fullWidth
										onClick={() => {
											modal.remove()
										}}
									>
										{t('trade-listings:deny-success-modal.go-to-listing')}
									</Button>
								</div>
							</ModalBody>
						</ModalContent>
					</ModalLayoutContainer>
				</ModalContainer>
			</Modal>
		)
	}
)
export default DenySuccessModal
