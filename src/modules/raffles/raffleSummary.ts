import { addSeconds } from 'utils/js/date'
import { Raffle } from './api/rafflesService'

/** Ticket numbers and dates shown for a raffle. */
export const getRaffleSummary = ({ raffleInfo, participants = [] }: Raffle) => {
	const { raffleTicketPrice, raffleOptions } = raffleInfo
	const price = raffleTicketPrice?.coin ?? raffleTicketPrice?.cw20Coin

	const ticketPrice = Number(price?.amount ?? 0)
	const ticketsSold = participants.reduce(
		(total, { ticketNumber }) => total + ticketNumber,
		0,
	)

	return {
		ticketPrice,
		ticketCurrency: price?.currency ?? '',
		ticketsSold,
		ticketsRemaining: (raffleOptions?.maxParticipantNumber ?? 0) - ticketsSold,
		volume: ticketPrice * ticketsSold,
		endDate: addSeconds(
			raffleOptions?.raffleStartDate,
			raffleOptions?.raffleDuration ?? 0,
		),
	}
}
