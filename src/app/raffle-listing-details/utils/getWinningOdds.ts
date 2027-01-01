import { Raffle } from 'modules/raffles/api/rafflesService'
import { getRaffleSummary } from 'modules/raffles/raffleSummary'

/** Share of the sold tickets that a wallet holds, in percent. */
export const getWinningOdds = (raffle: Raffle, address: string) => {
	const { ticketsSold } = getRaffleSummary(raffle)
	const tickets =
		raffle.participants?.find(({ user }) => user === address)?.ticketNumber ?? 0

	return ticketsSold ? (tickets / ticketsSold) * 100 : 0
}
