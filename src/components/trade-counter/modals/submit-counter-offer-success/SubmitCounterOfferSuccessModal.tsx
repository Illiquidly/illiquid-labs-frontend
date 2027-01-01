import React from 'react'
import { useTranslation } from 'next-i18next/pages'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon, ModalSuccessCircleIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import * as ROUTES from 'constants/routes'
import { useRouter } from 'next/router'
import getShortText from 'utils/js/getShortText'
import { ModalLayoutContainer } from 'components/layout'
import { Trade } from 'services/api/tradesService'
import {
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	Title,
	Subtitle,
} from './SubmitCounterOfferSuccessModal.styled'
import { ModalCloseButton } from 'components/listing-modals'

export interface SubmitCounterOfferSuccessModalProps {
	trade: Trade
}
const SubmitCounterOfferSuccessModal = NiceModal.create(
	({ trade }: SubmitCounterOfferSuccessModalProps) => {
		const modal = useModal()

		const { t } = useTranslation(['common', 'trade-listings'])


		const router = useRouter()

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								{t('trade-listings:submit-counter-offer-success-modal.title')}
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
											{t('trade-listings:submit-counter-offer-success-modal.question', {
												username: getShortText(trade?.tradeInfo?.owner ?? '', 8),
											})}
										</Title>
										<Subtitle>
											{t('trade-listings:submit-counter-offer-success-modal.note')}
										</Subtitle>
									</div>
								</div>
								<div />
								<div className='flex justify-between gap-3 mt-6'>
									<Button
										variant='secondary'
										fullWidth
										onClick={() => {
											router.push(ROUTES.TRADE_LISTINGS)
											modal.remove()
										}}
									>
										{t(
											'trade-listings:submit-counter-offer-success-modal.view-all-listings'
										)}
									</Button>
									<Button
										variant='gradient'
										fullWidth
										onClick={() => {
											router.push(
												`${ROUTES.TRADE_LISTING_DETAILS}?tradeId=${trade.tradeId}`
											)
											modal.remove()
										}}
									>
										{t('trade-listings:submit-counter-offer-success-modal.go-to-listing')}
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
export default SubmitCounterOfferSuccessModal
