import {
	MODIFIABLE_STATES,
	OPEN_FOR_OFFERS_STATES,
} from 'app/trade-listing-details/constants'
import { TRADE_STATE } from 'modules/trades/api/tradeInfo'
import { Trade } from 'modules/trades/api/tradesService'

/** What a wallet can do with a trade in its current state. */
export const getTradePermissions = (
	{ tradeInfo }: Trade,
	myAddress: string,
) => {
	const { owner, state, assetsWithdrawn } = tradeInfo
	const isMine = owner === myAddress

	return {
		isMine,
		canModify: isMine && MODIFIABLE_STATES.includes(state),
		canMakeOffer: !isMine && OPEN_FOR_OFFERS_STATES.includes(state),
		/** Only for the wallet whose offer was accepted, which `useWonOffer` looks up. */
		canWinnerWithdraw:
			!isMine && state === TRADE_STATE.Accepted && !assetsWithdrawn,
	}
}
