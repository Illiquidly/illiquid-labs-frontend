import { Coin } from 'modules/blockchain/assetTypes'
import { approveNFT, toCw721Coin } from 'modules/blockchain/nftMessages'
import { postManyTransactions } from 'modules/blockchain/postTransaction'
import { NFT } from 'modules/nfts/types'
import {
	addLuna,
	executeTradeContract,
	getTradeContractAddress,
	toTokensWanted,
} from './messages'

interface TradeOffer {
	amountNative?: string
	comment: string
	nfts: NFT[]
	whitelistedUsers: string[]
	tokensWanted?: Coin[]
	/** Collection addresses. */
	nftsWanted?: string[]
	previewNFT: NFT
}

const TO_LAST_TRADE = { action: { to_last_trade: {} } }

const addNFT = (nft: NFT) => [
	approveNFT(nft, getTradeContractAddress()),
	executeTradeContract({
		add_asset: { ...TO_LAST_TRADE, asset: toCw721Coin(nft) },
	}),
]

const buildTradeOffer = ({
	whitelistedUsers,
	amountNative,
	comment,
	nfts,
	nftsWanted,
	tokensWanted,
	previewNFT,
}: TradeOffer) => [
	// Starts out empty. Everything below is added to this "last trade".
	executeTradeContract({
		create_trade: { whitelisted_users: whitelistedUsers, comment },
	}),
	...(amountNative ? [addLuna(amountNative, { to_last_trade: true })] : []),
	...nfts.flatMap(addNFT),
	executeTradeContract({
		set_trade_preview: { ...TO_LAST_TRADE, asset: toCw721Coin(previewNFT) },
	}),
	...(nftsWanted?.length
		? [executeTradeContract({ add_n_f_ts_wanted: { nfts_wanted: nftsWanted } })]
		: []),
	...(tokensWanted?.length
		? [
				executeTradeContract({
					add_tokens_wanted: { tokens_wanted: toTokensWanted(tokensWanted) },
				}),
			]
		: []),
	// Publishes the trade.
	executeTradeContract({ confirm_trade: {} }),
]

export const listTradeOffers = async (offers: TradeOffer[]) =>
	postManyTransactions(offers.flatMap(buildTradeOffer))
