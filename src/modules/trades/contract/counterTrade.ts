import { approveNFT, toCw721Coin } from 'modules/blockchain/nftMessages'
import {
	postManyTransactions,
	postTransaction,
} from 'modules/blockchain/postTransaction'
import { NFT } from 'modules/nfts/types'
import {
	addLuna,
	executeTradeContract,
	getTradeContractAddress,
} from './messages'

interface CounterTradeOffer {
	tradeId: number
	amountNative?: string
	comment?: string
	cw721Tokens: NFT[]
}

export const listCounterTradeOffer = async ({
	tradeId,
	amountNative,
	comment,
	cw721Tokens,
}: CounterTradeOffer) => {
	const toLastCounterTrade = {
		action: { to_last_counter_trade: { trade_id: tradeId } },
	}

	return postManyTransactions([
		executeTradeContract({
			suggest_counter_trade: { trade_id: tradeId, comment },
		}),
		...(amountNative ? [addLuna(amountNative, toLastCounterTrade)] : []),
		...cw721Tokens.flatMap(nft => [
			approveNFT(nft, getTradeContractAddress()),
			executeTradeContract({
				add_asset: { asset: toCw721Coin(nft), ...toLastCounterTrade },
			}),
		]),
		executeTradeContract({ confirm_counter_trade: { trade_id: tradeId } }),
	])
}

/** Publishes a counter trade whose creation was left unfinished. */
export const confirmCounterTrade = async (counterId: number, tradeId: number) =>
	postTransaction(
		executeTradeContract({
			confirm_counter_trade: { counter_id: counterId, trade_id: tradeId },
		}),
	)

const withdrawCounterAssets = (tradeId: number, counterId: number) =>
	executeTradeContract({
		withdraw_all_from_counter: { trade_id: tradeId, counter_id: counterId },
	})

export const withdrawAllFromCounter = async (
	tradeId: number,
	counterId: number,
) => postTransaction(withdrawCounterAssets(tradeId, counterId))

export const cancelCounterTradeAndWithdraw = async (
	counterId: number,
	tradeId: number,
) =>
	postManyTransactions([
		executeTradeContract({
			cancel_counter_trade: { trade_id: tradeId, counter_id: counterId },
		}),
		withdrawCounterAssets(tradeId, counterId),
	])
