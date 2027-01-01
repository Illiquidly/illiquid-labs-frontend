import { NFT } from 'modules/nfts/types'

export interface LoanTermsFormValues {
	tokenAmount: string
	tokenName: string
	interestRate: string
	/** In days. */
	loanPeriod: string
	comment: string
}

export interface LoanFormValues extends LoanTermsFormValues {
	coverNFT: NFT
	selectedNFTs: NFT[]
}
