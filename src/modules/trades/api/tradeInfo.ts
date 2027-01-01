import {
	Coin,
	Cw1155Coin,
	Cw721Coin,
	ListedAsset,
} from 'modules/blockchain/assetTypes'
import { LookingFor } from 'modules/trades/types'
import { NetworkName } from 'types/common'

export const TRADE_STATE = {
	Accepted: 'accepted',
	Cancelled: 'cancelled',
	Countered: 'countered',
	Created: 'created',
	Published: 'published',
	Refused: 'refused',
} as const

export type TRADE_STATE = (typeof TRADE_STATE)[keyof typeof TRADE_STATE]

interface NFTWanted {
	id: number
	network: NetworkName
	collectionAddress: string
	collectionName: string
	symbol: string
}

interface TokenWanted {
	coin?: Coin
	cw721Coin?: Cw721Coin
	cw1155Coin?: Cw1155Coin
}

interface TradeAdditionalInfo {
	ownerComment: {
		comment: string
		time: string
	}
	time: string
	tokensWanted: TokenWanted[]
	tradePreview: ListedAsset
	traderComment: {
		comment?: string
		time?: string
	}
	nftsWanted: NFTWanted[]
	lookingFor: LookingFor[]
}

/** On-chain state of a trade. Counter trades have the same one. */
export interface TradeInfo {
	acceptedInfo: {
		counterId?: number
	}
	assetsWithdrawn: boolean
	lastCounterId?: number
	associatedAssets: ListedAsset[]
	additionalInfo: TradeAdditionalInfo
	owner: string
	state: TRADE_STATE
	/** Only these addresses can see the trade. Empty when it is public. */
	whitelistedUsers?: string[]
}
