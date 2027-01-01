import { apiClient } from 'utils/http/clients'
import { Collection, NFT } from './types'

export const WALLET_NFT_STATE = {
	Full: 0, // All old txs were loaded
	Partial: 1, // There is still some old info to query to have a complete nft_interacted array
	Updating: 2, // The API is currently updating info for the address
} as const

export type WALLET_NFT_STATE =
	(typeof WALLET_NFT_STATE)[keyof typeof WALLET_NFT_STATE]

interface IndexedRange {
	oldest?: string
	newest?: string
}

interface WalletNFTsResponse {
	ownedCollections: Collection[]
	state: WALLET_NFT_STATE
	ownedTokens: NFT[]
	txs: {
		external: IndexedRange
		internal: IndexedRange
	}
}

/** Starts a re-index of the wallet and returns what is known so far. */
const requestUpdateNFTs = async (network: string, address: string) =>
	apiClient.patch<WalletNFTsResponse>(`nft-content/${network}/${address}/update`)

const requestNFTs = async (network: string, address: string) =>
	apiClient.get<WalletNFTsResponse>(`nft-content/${network}/${address}`)

export const WalletNFTsService = { requestUpdateNFTs, requestNFTs }
