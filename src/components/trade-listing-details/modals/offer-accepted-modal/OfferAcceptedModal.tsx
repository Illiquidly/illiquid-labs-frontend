import React from 'react'
import { useTranslation } from 'next-i18next/pages'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon, ModalSuccessCircleIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import * as ROUTES from 'constants/routes'
import { useRouter } from 'next/router'
import { CounterTrade } from 'services/api/counterTradesService'
import getShortText from 'utils/js/getShortText'
import { ModalLayoutContainer } from 'components/layout'
import { Trade } from 'services/api/tradesService'

import {
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	Title,
} from './OfferAcceptedModal.styled'

export interface OfferAcceptedModalProps {
	trade: Trade
	counterTrade: CounterTrade
}
const OfferAcceptedModal = NiceModal.create(
	({ counterTrade }: OfferAcceptedModalProps) => {
		const modal = useModal()

		const { t } = useTranslation(['common', 'trade-listings'])

		const router = useRouter()

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								{t('trade-listings:offer-accepted-modal.title')}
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
									<div className='min-h-8 min-w-8'>
										<ModalSuccessCircleIcon />
									</div>
									<div>
										<Title>
											{t('trade-listings:offer-accepted-modal.answer', {
												username: getShortText(counterTrade?.tradeInfo?.owner ?? '', 8),
											})}
										</Title>
									</div>
								</div>

								<div className='mt-6 flex justify-between gap-3'>
									<Button
										variant='secondary'
										fullWidth
										onClick={() => {
											modal.remove()
										}}
									>
										{t('trade-listings:offer-accepted-modal.back-to-listing')}
									</Button>
									<Button
										variant='gradient'
										fullWidth
										onClick={() => {
											router.push(ROUTES.DASHBOARD)
											modal.remove()
										}}
									>
										{t('trade-listings:offer-accepted-modal.go-to-dashboard')}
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
export default OfferAcceptedModal
