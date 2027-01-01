import { NFT } from 'modules/nfts/types'

/** Lets a contract move the NFT out of the sender's wallet. */
export const approveNFT = (
	{ collectionAddress, tokenId }: NFT,
	spender: string,
) => ({
	contractAddress: collectionAddress,
	message: { approve: { spender, token_id: tokenId } },
})

export const toCw721Coin = ({ collectionAddress, tokenId }: NFT) => ({
	cw721_coin: { address: collectionAddress, token_id: tokenId },
})
