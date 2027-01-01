import { Coin } from 'modules/blockchain/assetTypes'
import { postManyTransactions } from 'modules/blockchain/postTransaction'
import { executeTradeContract, toTokensWanted } from './messages'

export const updateTrade = async (
	tradeId: number,
	comment: string,
	tokensWanted: Coin[],
	nftsWanted: string[],
) =>
	postManyTransactions([
		executeTradeContract({ set_comment: { trade_id: tradeId, comment } }),
		executeTradeContract({
			set_n_f_ts_wanted: { trade_id: tradeId, nfts_wanted: nftsWanted },
		}),
		executeTradeContract({
			set_tokens_wanted: {
				trade_id: tradeId,
				tokens_wanted: toTokensWanted(tokensWanted),
			},
		}),
	])

export const cancelAndWithdrawTrade = async (tradeId: number) =>
	postManyTransactions([
		executeTradeContract({ cancel_trade: { trade_id: tradeId } }),
		executeTradeContract({ withdraw_all_from_trade: { trade_id: tradeId } }),
	])
