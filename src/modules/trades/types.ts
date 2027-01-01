import { NFT } from 'modules/nfts/types'
import { NetworkName } from 'types/common'
import { FilterOption } from 'types/options'
import { LOOKING_FOR_TYPE, VISIBILITY_TYPE } from './constants'

/** What the owner wants in return. */
export interface TradeWishFormValues {
	lookingForType: LOOKING_FOR_TYPE
	collections: FilterOption[]
	tokenAmount: string
	tokenName: string
	comment: string
}

export interface TradeFormValues extends TradeWishFormValues {
	coverNFT: NFT
	selectedNFTs: NFT[]
	visibilityType: VISIBILITY_TYPE
	walletAddress: string
}

export interface TradeCounterFormValues {
	comment: string
	selectedNFTs: NFT[]
	tokenAmount: string
	tokenName: string
}

/** A collection or an amount of a token. */
export interface LookingFor {
	id?: number
	network: NetworkName
	collectionAddress?: string
	collectionName?: string
	symbol?: string
	currency?: string
	amount?: string
	denom?: string
}
