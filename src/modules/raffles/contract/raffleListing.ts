import { toBaseUnits } from 'modules/blockchain/amounts'
import {
	getDefaultChainDenom,
	getDenomForCurrency,
} from 'modules/blockchain/denoms'
import { approveNFT } from 'modules/blockchain/nftMessages'
import {
	postManyTransactions,
	postTransaction,
} from 'modules/blockchain/postTransaction'
import { NFT } from 'modules/nfts/types'
import { keysToSnake } from 'utils/js/keysToSnake'
import { executeRaffleContract, getRaffleContractAddress } from './messages'

interface RaffleOptions {
	comment?: string
	maxParticipantNumber?: number
	maxTicketPerAddress?: number
	/** In seconds. */
	raffleDuration?: number
	/** Index of the cover among the raffled NFTs. */
	rafflePreview?: number
	raffleStartTimestamp?: number
	raffleTimeout?: number
}

const toTicketPrice = (amount: number | string, denom: string) => ({
	coin: { amount: toBaseUnits(amount), denom },
})

export const createRaffleListing = async (
	nfts: NFT[],
	ticketPriceLuna: string | number,
	raffleOptions: RaffleOptions,
) =>
	postManyTransactions([
		...nfts.map(nft => approveNFT(nft, getRaffleContractAddress())),
		executeRaffleContract({
			create_raffle: {
				assets: nfts.map(({ collectionAddress, tokenId }) => ({
					cw721_coin: { token_id: tokenId, address: collectionAddress },
				})),
				raffle_options: keysToSnake(raffleOptions),
				raffle_ticket_price: toTicketPrice(ticketPriceLuna, getDefaultChainDenom()),
			},
		}),
	])

export const modifyRaffleListing = async (
	raffleId: number,
	raffleOptions: RaffleOptions,
	ticketPriceAmount?: number,
	ticketPriceCurrency = '',
) =>
	postTransaction(
		executeRaffleContract({
			modify_raffle: {
				raffle_id: raffleId,
				raffle_options: keysToSnake(raffleOptions),
				...(ticketPriceAmount
					? {
							raffle_ticket_price: toTicketPrice(
								Number(ticketPriceAmount).toFixed(3),
								getDenomForCurrency(ticketPriceCurrency),
							),
						}
					: {}),
			},
		}),
	)

export const cancelRaffleListing = async (raffleId: number) =>
	postTransaction(
		executeRaffleContract({ cancel_raffle: { raffle_id: raffleId } }),
	)
