import { DEFAULT_TOKEN_NAME } from 'constants/core'
import { Raffle } from 'modules/raffles/api/rafflesService'
import { getRaffleSummary } from 'modules/raffles/raffleSummary'
import { RaffleTermsFormValues } from 'modules/raffles/types'

/** Current terms of a raffle, as the values its edit form starts with. */
export const getEditableRaffle = (raffle: Raffle): RaffleTermsFormValues => {
	const { ticketPrice, endDate } = getRaffleSummary(raffle)
	const { raffleOptions } = raffle.raffleInfo

	return {
		endDate,
		endTime: endDate,
		ticketSupply: String(raffleOptions?.maxParticipantNumber ?? 0),
		ticketPrice: String(ticketPrice),
		ticketPriceCurrency: DEFAULT_TOKEN_NAME,
		comment: raffleOptions?.comment ?? '',
	}
}
