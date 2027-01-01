import { NFT } from 'modules/nfts/types'

export interface RaffleTermsFormValues {
	endDate: Date
	endTime: Date
	ticketSupply: string
	ticketPrice: string
	ticketPriceCurrency: string
	comment: string
}

export interface RaffleFormValues extends RaffleTermsFormValues {
	coverNFT: NFT
	selectedNFTs: NFT[]
}
