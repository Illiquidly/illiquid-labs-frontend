import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import { ModalLayoutContainer } from 'components/layout'
import { Raffle } from 'services/api/rafflesService'
import {
	ModalCloseButton,
	ModalBodySpaced,
	ModalContainer,
	ModalHeader,
	ModalContent,
} from 'components/listing-modals'
import { addSeconds, formatDate, fromNow, parseDate } from 'utils/js/date'

interface BuyRaffleReviewModalProps {
	raffle: Raffle
	ticketNumber: number
}

const BuyRaffleReviewModal = NiceModal.create(
	({ raffle, ticketNumber }: BuyRaffleReviewModalProps) => {
		const modal = useModal()

		const endsIn = addSeconds(
			raffle?.raffleInfo?.raffleOptions?.raffleStartDate,
			raffle?.raffleInfo?.raffleOptions?.raffleDuration ?? 0,
		)

		const raffleStartDate = parseDate(
			raffle?.raffleInfo?.raffleOptions?.raffleStartDate,
		)

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								Raffle Preview
								<ModalCloseButton onClick={modal.remove}>
									<ModalCloseIcon />
								</ModalCloseButton>
							</ModalHeader>
							<ModalBodySpaced>
								<div className='flex flex-col gap-3'>
									<div className='flex w-full bg-dark300 shadow-small rounded-lg p-2.5 px-5 justify-between'>
										<div className='font-body font-medium text-base leading-6 text-gray600'>
											Raffle Started
										</div>
										<div className='font-body font-medium text-base leading-6 text-gray600 font-semibold text-gray1000'>
											{`${formatDate(
												raffleStartDate,
												'MMMM Do YYYY',
											)} (${fromNow(raffleStartDate)})`}
										</div>
									</div>

									<div className='flex w-full bg-dark300 shadow-small rounded-lg p-2.5 px-5 justify-between'>
										<div className='font-body font-medium text-base leading-6 text-gray600'>
											Ticket End in
										</div>
										<div className='font-body font-medium text-base leading-6 text-gray600 font-semibold text-gray1000'>{`${formatDate(
											endsIn,
											'MMMM Do YYYY',
										)} (${fromNow(endsIn)})`}</div>
									</div>

									<div className='flex w-full bg-dark300 shadow-small rounded-lg p-2.5 px-5 justify-between'>
										<div className='font-body font-medium text-base leading-6 text-gray600'>
											Amount of Tickets
										</div>
										<div className='font-body font-medium text-base leading-6 text-gray600 font-semibold text-gray1000'>
											{Number(ticketNumber) === 1
												? `${ticketNumber} Ticket`
												: `${ticketNumber} Tickets`}
										</div>
									</div>

									<div className='flex w-full bg-dark300 shadow-small rounded-lg p-2.5 px-5 justify-between'>
										<div className='font-body font-medium text-base leading-6 text-gray600'>
											Ticket Cost
										</div>
										<div className='font-body font-medium text-base leading-6 text-gray600 font-semibold text-gray1000'>
											{`${
												raffle?.raffleInfo?.raffleTicketPrice?.coin?.amount ??
												raffle?.raffleInfo?.raffleTicketPrice?.cw20Coin?.amount ??
												0
											} ${
												raffle?.raffleInfo?.raffleTicketPrice?.coin?.currency ??
												raffle?.raffleInfo?.raffleTicketPrice?.cw20Coin?.currency
											}`}
										</div>
									</div>

									<div className='flex w-full bg-dark300 shadow-small rounded-lg p-2.5 px-5 justify-between'>
										<div className='font-body font-medium text-base leading-6 text-gray600'>
											Total Cost
										</div>
										<div className='font-body font-medium text-base leading-6 text-gray600 font-semibold text-gray1000'>
											{`${(
												Number(
													raffle?.raffleInfo?.raffleTicketPrice?.coin?.amount ??
														raffle?.raffleInfo?.raffleTicketPrice?.cw20Coin?.amount ??
														0,
												) * ticketNumber
											).toFixed(3)} ${
												raffle?.raffleInfo?.raffleTicketPrice?.coin?.currency ??
												raffle?.raffleInfo?.raffleTicketPrice?.cw20Coin?.currency
											}`}
										</div>
									</div>
								</div>
								<div className='flex'>
									<Button
										variant='gradient'
										fullWidth
										onClick={() => {
											modal.resolve()
											modal.remove()
										}}
									>
										Buy Ticket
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
export default BuyRaffleReviewModal
