import { postManyTransactions } from 'modules/blockchain/postTransaction'
import { executeTradeContract } from './messages'
import { payFeeAndWithdraw } from './tradeFee'

export const acceptTrade = async (
	counterId: number,
	tradeId: number,
	comment?: string,
	withdraw?: boolean,
) =>
	postManyTransactions([
		executeTradeContract({
			accept_trade: {
				counter_id: counterId,
				trade_id: tradeId,
				...(comment ? { comment } : {}),
			},
		}),
		...(withdraw ? [await payFeeAndWithdraw(tradeId, counterId)] : []),
	])

export const refuseCounterTrade = async (
	tradeId: number,
	counterId: number,
	comment?: string,
) => {
	const counterTrade = { trade_id: tradeId, counter_id: counterId }

	return postManyTransactions([
		...(comment
			? [
					executeTradeContract({
						review_counter_trade: { ...counterTrade, comment },
					}),
				]
			: []),
		executeTradeContract({ refuse_counter_trade: counterTrade }),
	])
}
