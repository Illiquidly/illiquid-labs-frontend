import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon, ModalSuccessCircleIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import * as ROUTES from 'constants/routes'
import { useRouter } from 'next/router'
import getShortText from 'utils/js/getShortText'
import { ModalLayoutContainer } from 'components/layout'
import { Trade } from 'services/api/tradesService'
import {
	ModalCloseButton,
	ModalBodySpaced,
	ModalContainer,
	ModalHeader,
	ModalContent,
} from 'components/listing-modals'

export interface SubmitCounterOfferSuccessModalProps {
	trade: Trade
}
const SubmitCounterOfferSuccessModal = NiceModal.create(
	({ trade }: SubmitCounterOfferSuccessModalProps) => {
		const modal = useModal()

		const router = useRouter()

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								Submit counter offer
								<ModalCloseButton onClick={modal.remove}>
									<ModalCloseIcon />
								</ModalCloseButton>
							</ModalHeader>
							<ModalBodySpaced>
								<div className='flex gap-2'>
									<div className='min-w-[32px] min-h-[32px]'>
										<ModalSuccessCircleIcon />
									</div>
									<div>
										<p className='font-body font-semibold text-base leading-5 m-0 mb-1 text-gray1000'>
											{`You’ve successfully sent ${getShortText(trade?.tradeInfo?.owner ?? '', 8)} your offer!`}
										</p>
										<p className='font-heebo font-normal text-sm leading-5 m-0 text-gray700'>
											We’ve sent them a message, so hang tight as they take a look.
										</p>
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
										View All Listings
									</Button>
									<Button
										variant='gradient'
										fullWidth
										onClick={() => {
											router.push(
												`${ROUTES.TRADE_LISTING_DETAILS}?tradeId=${trade.tradeId}`,
											)
											modal.remove()
										}}
									>
										Go To Listing
									</Button>
								</div>
							</ModalBodySpaced>
						</ModalContent>
					</ModalLayoutContainer>
				</ModalContainer>
			</Modal>
		)
	},
)
export default SubmitCounterOfferSuccessModal
