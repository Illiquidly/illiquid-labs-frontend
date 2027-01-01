import { NetworkName } from 'types/common'

type Id = string | number

export const raffleKeys = {
	all: ['raffles'] as const,
	detail: (networkName: NetworkName, raffleId: Id) =>
		[...raffleKeys.all, 'detail', networkName, String(raffleId)] as const,
	lists: () => [...raffleKeys.all, 'list'] as const,
	listings: (params: object) =>
		[...raffleKeys.lists(), 'listings', params] as const,
	similar: (params: object) =>
		[...raffleKeys.lists(), 'similar', params] as const,
	withParticipants: (activityType: string, request: object) =>
		[...raffleKeys.lists(), 'with-participants', activityType, request] as const,
}
