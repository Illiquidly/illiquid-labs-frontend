import { useQuery } from '@tanstack/react-query'

import { getTradePermissions } from 'app/trade-listing-details/utils/getTradePermissions'
import { CounterTradesService } from 'modules/trades/api/counterTradesService'
import { TRADE_STATE } from 'modules/trades/api/tradeInfo'
import { Trade } from 'modules/trades/api/tradesService'
import { tradeKeys } from 'modules/trades/tradeKeys'
import { useAddress } from 'modules/wallet/useAddress'
import { useNetworkName } from 'modules/wallet/useWallet'

/** The viewer's accepted offer on a trade, while its assets still have to be withdrawn. */
export const useWonOffer = (trade: Trade) => {
	const networkName = useNetworkName()
	const myAddress = useAddress()
	const { tradeId } = trade
	const { canWinnerWithdraw } = getTradePermissions(trade, myAddress)

	const { data: acceptedOffers } = useQuery({
		queryKey: tradeKeys.wonOffer(networkName, tradeId, myAddress),
		queryFn: () =>
			CounterTradesService.getAllCounterTrades(
				networkName,
				{
					owners: [myAddress],
					tradeIds: [`${tradeId}`],
					states: [TRADE_STATE.Accepted],
				},
				{ limit: 1, page: 1 },
			),
		enabled: canWinnerWithdraw,
	})

	// The query keeps its data after the withdrawal, when nothing is left to withdraw.
	return canWinnerWithdraw ? acceptedOffers?.data?.[0] : undefined
}
