import React from 'react'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import { ModalLayoutContainer } from 'components/layout'
import { Raffle } from 'services/api/rafflesService'
import {
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	DescriptionCard,
	DescriptionCardLabel,
	DescriptionCardContent,
} from './BuyRaffleReviewModal.styled'
import { ModalCloseButton } from 'components/listing-modals'
import { addSeconds, formatDate, fromNow, parseDate } from 'utils/js/date'

export interface BuyRaffleReviewModalProps {
	raffle: Raffle
	ticketNumber: number
}

const BuyRaffleReviewModal = NiceModal.create(
	({ raffle, ticketNumber }: BuyRaffleReviewModalProps) => {
		const modal = useModal()


		const endsIn = addSeconds(raffle?.raffleInfo?.raffleOptions?.raffleStartDate, raffle?.raffleInfo?.raffleOptions?.raffleDuration ?? 0)

		const raffleStartDate = parseDate(
			raffle?.raffleInfo?.raffleOptions?.raffleStartDate
		)

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								{"Raffle Preview"}
								<ModalCloseButton onClick={modal.remove}>
								<ModalCloseIcon />
							</ModalCloseButton>
							</ModalHeader>
							<ModalBody>
								<div className='flex flex-col gap-3'>
									<DescriptionCard>
										<DescriptionCardLabel>
											{"Raffle Started"}
										</DescriptionCardLabel>
										<DescriptionCardContent>
											{`${formatDate(
												raffleStartDate,
												'MMMM Do YYYY'
											)} (${fromNow(raffleStartDate)})`}
										</DescriptionCardContent>
									</DescriptionCard>

									<DescriptionCard>
										<DescriptionCardLabel>
											{"Ticket End in"}
										</DescriptionCardLabel>
										<DescriptionCardContent>{`${formatDate(
											endsIn,
											'MMMM Do YYYY'
										)} (${fromNow(endsIn)})`}</DescriptionCardContent>
									</DescriptionCard>

									<DescriptionCard>
										<DescriptionCardLabel>
											{"Amount of Tickets"}
										</DescriptionCardLabel>
										<DescriptionCardContent>
											{(Number(ticketNumber) === 1 ? `${ticketNumber} Ticket` : `${ticketNumber} Tickets`)}
										</DescriptionCardContent>
									</DescriptionCard>

									<DescriptionCard>
										<DescriptionCardLabel>
											{"Ticket Cost"}
										</DescriptionCardLabel>
										<DescriptionCardContent>
											{`${
												raffle?.raffleInfo?.raffleTicketPrice?.coin?.amount ??
												raffle?.raffleInfo?.raffleTicketPrice?.cw20Coin?.amount ??
												0
											} ${
												raffle?.raffleInfo?.raffleTicketPrice?.coin?.currency ??
												raffle?.raffleInfo?.raffleTicketPrice?.cw20Coin?.currency
											}`}
										</DescriptionCardContent>
									</DescriptionCard>

									<DescriptionCard>
										<DescriptionCardLabel>
											{"Total Cost"}
										</DescriptionCardLabel>
										<DescriptionCardContent>
											{`${(
												Number(
													raffle?.raffleInfo?.raffleTicketPrice?.coin?.amount ??
														raffle?.raffleInfo?.raffleTicketPrice?.cw20Coin?.amount ??
														0
												) * ticketNumber
											).toFixed(3)} ${
												raffle?.raffleInfo?.raffleTicketPrice?.coin?.currency ??
												raffle?.raffleInfo?.raffleTicketPrice?.cw20Coin?.currency
											}`}
										</DescriptionCardContent>
									</DescriptionCard>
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
										{"Buy Ticket"}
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
export default BuyRaffleReviewModal
