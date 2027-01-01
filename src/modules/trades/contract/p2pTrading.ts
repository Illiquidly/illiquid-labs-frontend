import {
	cancelCounterTradeAndWithdraw,
	confirmCounterTrade,
	listCounterTradeOffer,
	withdrawAllFromCounter,
} from './counterTrade'
import { listTradeOffers } from './listTradeOffers'
import { cancelAndWithdrawTrade, updateTrade } from './manageTrade'
import { acceptTrade, refuseCounterTrade } from './reviewCounterTrade'
import {
	getAcceptedTradeFee,
	simulateTradeFee,
	withdrawAcceptedTrade,
} from './tradeFee'

export const P2PTradingContract = {
	listTradeOffers,
	updateTrade,
	cancelAndWithdrawTrade,
	listCounterTradeOffer,
	confirmCounterTrade,
	withdrawAllFromCounter,
	cancelCounterTradeAndWithdraw,
	acceptTrade,
	refuseCounterTrade,
	getAcceptedTradeFee,
	simulateTradeFee,
	withdrawAcceptedTrade,
	/** The trade's owner sends the same message as whoever made the accepted offer. */
	withdrawPendingAssets: withdrawAcceptedTrade,
}
