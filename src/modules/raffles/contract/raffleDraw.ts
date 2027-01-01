import { postTransaction } from 'modules/blockchain/postTransaction'
import { DrandResponse } from 'modules/raffles/api/drandService'
import { keysToSnake } from 'utils/js/keysToSnake'
import { executeRaffleContract } from './messages'

export const provideRandomness = async (
	raffleId: number,
	randomness: DrandResponse,
) =>
	postTransaction(
		executeRaffleContract({
			update_randomness: keysToSnake({ raffleId, randomness }),
		}),
	)

export const drawRaffle = async (raffleId: number) =>
	postTransaction(executeRaffleContract({ claim_nft: { raffle_id: raffleId } }))
