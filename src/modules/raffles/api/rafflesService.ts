import {
	HumanCoin,
	HumanCw20Coin,
	ListedAsset,
} from 'modules/blockchain/assetTypes'
import { NFT } from 'modules/nfts/types'
import {
	APIGetAllResponse,
	APIPagination,
	NetworkName,
	SortOrder,
} from 'types/common'
import {
	buildListQuery,
	whereContains,
	whereEquals,
	whereIn,
	whereNotIn,
} from 'utils/api/crudFilters'
import { apiClient } from 'utils/http/clients'
import { keysToCamel } from 'utils/js/keysToCamel'

export const RAFFLE_STATE = {
	Closed: 'closed',
	Created: 'created',
	Started: 'started',
	Finished: 'finished',
	Claimed: 'claimed',
	Cancelled: 'cancelled',
} as const

export type RAFFLE_STATE = (typeof RAFFLE_STATE)[keyof typeof RAFFLE_STATE]

export interface RaffleParticipant {
	id: number
	raffleId: number
	user: string
	ticketNumber: number
	updatedAt: string
	raffle: string
}

interface RaffleOptions {
	raffleStartDate: string // ISO 8601 Date
	raffleDuration: number // seconds
	raffleTimeout: number // seconds
	comment?: string
	maxParticipantNumber: number
	maxTicketPerAddress?: number
	rafflePreview: {
		cw721Coin: NFT
	}
}

interface RaffleInfo {
	id: number
	owner: string
	allAssociatedAssets: ListedAsset[]
	/** `rawAmount` is in base units. */
	raffleTicketPrice: {
		cw20Coin: HumanCw20Coin & { rawAmount: string }
		coin: HumanCoin & { rawAmount: string }
	}
	numberOfTickets: number
	randomnessOwner?: string
	winner?: string
	state: RAFFLE_STATE
	raffleOptions: RaffleOptions
}

export interface Raffle {
	network: NetworkName
	raffleId: number
	id: number
	raffleInfo: RaffleInfo
	participants?: RaffleParticipant[]
}

interface RaffleFilters {
	raffleIds?: string[]
	states?: string[]
	collections?: string[]
	participatedBy?: string[]
	owners?: string[]
	excludeRaffles?: (string | number)[]
	favoritesOf?: string
	search?: string
	wonByMe?: boolean
	excludeMyRaffles?: boolean
	myAddress: string
	hasParticipants?: boolean
}

const getAllRaffles = async (
	network: string,
	filters?: RaffleFilters,
	pagination?: APIPagination,
	sort: SortOrder = 'ASC',
) => {
	const whereHasParticipants = filters?.hasParticipants
		? [{ 'participants.ticketNumber': { $ne: 0 } }]
		: []

	const query = buildListQuery({
		conditions: [
			{ network },
			...whereIn('raffleId', filters?.raffleIds),
			...whereIn('state', filters?.states),
			...whereIn(
				'cw721Assets_collection_join.collectionAddress',
				filters?.collections,
			),
			...whereHasParticipants,
			...whereIn('participants.user', filters?.participatedBy),
			...whereIn('owner', filters?.owners),
			...whereNotIn('raffleId', filters?.excludeRaffles),
			...whereEquals('raffleFavorites.user', filters?.favoritesOf),
			...whereContains('cw721Assets.allNftInfo', filters?.search),
			...whereNotIn(
				'owner',
				filters?.excludeMyRaffles ? [filters.myAddress] : undefined,
			),
			...whereEquals('winner', filters?.wonByMe ? filters.myAddress : undefined),
		],
		pagination,
		sortField: 'raffleEndDate',
		sort,
	})

	return apiClient.get<APIGetAllResponse<Raffle>>(`raffles?${query}`)
}

/** Asks the backend to re-index the raffle from chain and returns the fresh copy. */
const getRaffle = async (network: string, raffleId: string) => {
	const raffle = await apiClient.patch(
		`raffles?network=${network}&raffleId=${raffleId}`,
	)

	return keysToCamel<Raffle>(raffle)
}

export const RafflesService = { getAllRaffles, getRaffle }
