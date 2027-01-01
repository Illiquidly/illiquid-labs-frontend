import { NFT } from 'modules/nfts/types'

/** Amount in base units, such as 1500000 uluna. */
export interface Coin {
	amount: number | string
	denom: string
}

/** Amount as people read it, such as 1.5 luna. */
export interface HumanCoin {
	amount: string
	currency: string
}

export interface HumanCw20Coin extends HumanCoin {
	address: string
}

export interface Cw721Coin {
	address: string
	tokenId: string
}

export interface Cw1155Coin {
	address: string
	tokenId: string
}

/** One of the things up for trade, loan or raffle. */
export interface ListedAsset {
	cw721Coin?: NFT
	cw1155Coin?: Cw1155Coin
	coin?: HumanCoin
}
