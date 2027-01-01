import { postManyTransactions } from 'modules/blockchain/postTransaction'
import { AirdropNFT } from './types'

const transferTokens = async (nfts: AirdropNFT[], memo?: string) =>
	postManyTransactions(
		nfts
			.filter(({ collectionAddress }) => collectionAddress)
			.map(({ collectionAddress, tokenId, recipient }) => ({
				contractAddress: collectionAddress,
				message: { transfer_nft: { token_id: tokenId, recipient } },
			})),
		memo,
	)

export const Cw721Contract = { transferTokens }
