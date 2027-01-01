import { Raffle, RaffleParticipant } from 'modules/raffles/api/rafflesService'

/** The winner first, then the viewer, then by tickets bought. */
export const sortParticipants = (
	{ raffleInfo, participants = [] }: Raffle,
	myAddress: string,
) => {
	const getRank = ({ user }: RaffleParticipant) => {
		if (user === raffleInfo.winner) {
			return 2
		}

		return user === myAddress ? 1 : 0
	}

	return participants.toSorted(
		(left, right) =>
			getRank(right) - getRank(left) ||
			(right.ticketNumber ?? 0) - (left.ticketNumber ?? 0),
	)
}
