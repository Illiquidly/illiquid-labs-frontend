import { NFT } from 'modules/nfts/types'
import { AIRDROP_TYPE } from 'modules/transfers/sendTypes'

export interface AirdropNFT extends NFT {
	recipient: string
}

export interface SendFormValues {
	selectedNFTs: AirdropNFT[]
	memo: string
	/** Receives every NFT of a multisend. Airdrops have a recipient per NFT. */
	recipient: string
	airdropType: AIRDROP_TYPE
	/** Name of the uploaded CSV file. */
	fileName: string
}
