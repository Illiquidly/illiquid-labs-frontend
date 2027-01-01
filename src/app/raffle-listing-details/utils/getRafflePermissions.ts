import { Raffle, RAFFLE_STATE } from 'modules/raffles/api/rafflesService'
import { getRaffleSummary } from 'modules/raffles/raffleSummary'

/** What a wallet can do with a raffle in its current state. */
export const getRafflePermissions = (raffle: Raffle, myAddress: string) => {
	const { raffleInfo, participants = [] } = raffle
	const { state, owner, winner, raffleOptions } = raffleInfo
	const { ticketsSold } = getRaffleSummary(raffle)
	const maxTickets =
		raffleOptions?.maxParticipantNumber ?? Number.POSITIVE_INFINITY
	const isMine = owner === myAddress

	return {
		isMine,
		canModify: isMine && state !== RAFFLE_STATE.Cancelled && !participants.length,
		canBuyTickets:
			!isMine && state === RAFFLE_STATE.Started && ticketsSold < maxTickets,
		canDraw: state === RAFFLE_STATE.Finished && !winner,
		/** Only for a randomness provider, which the page's url tells. */
		canProvideRandomness: state === RAFFLE_STATE.Closed,
	}
}
