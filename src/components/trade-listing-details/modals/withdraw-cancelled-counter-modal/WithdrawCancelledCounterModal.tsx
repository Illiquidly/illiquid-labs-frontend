import React from 'react'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon, ModalErrorCircleIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import { CounterTrade } from 'services/api/counterTradesService'
import getShortText from 'utils/js/getShortText'
import { ModalLayoutContainer } from 'components/layout'
import { Trade } from 'services/api/tradesService'

import { TextAreaField } from 'components/form'
import {
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	Title,
	Subtitle,
} from './WithdrawCancelledCounterModal.styled'

export interface WithdrawCancelledCounterModalProps {
	trade: Trade
	counterTrade: CounterTrade
}
const WithdrawCancelledCounterModal = NiceModal.create(
	({ trade, counterTrade }: WithdrawCancelledCounterModalProps) => {
		const modal = useModal()

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								{"Offer Denied"}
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
										<ModalErrorCircleIcon />
									</div>
									<div>
										<Title>
											{`${getShortText(trade.tradeInfo.owner ?? '', 8)} denied your offer!`}
										</Title>
										<Subtitle>
											{"You can withdraw your offer."}
										</Subtitle>
									</div>
								</div>

								<div className='flex'>
									<TextAreaField
										label={`${getShortText(trade.tradeInfo.owner ?? '', 8)}'s comment`}
										id='comment'
										disabled
										value={
											counterTrade?.tradeInfo?.additionalInfo?.traderComment?.comment ?? ''
										}
										style={{ height: '128px' }}
										placeholder={"Enter text"}
									/>
								</div>

								<div className='mt-6 flex justify-between gap-3'>
									<Button
										variant='secondary'
										fullWidth
										onClick={() => {
											modal.remove()
										}}
									>
										{"Back to Listing"}
									</Button>
									<Button
										variant='gradient'
										fullWidth
										onClick={() => {
											modal.resolve({ counterTrade, trade })
											modal.remove()
										}}
									>
										{"Withdraw offer"}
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
export default WithdrawCancelledCounterModal
