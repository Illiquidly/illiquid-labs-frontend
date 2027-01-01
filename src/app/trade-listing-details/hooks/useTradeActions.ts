import { getTradePermissions } from 'app/trade-listing-details/utils/getTradePermissions'
import { TRADE_CREATE_LISTING } from 'constants/routes'
import { removeListing } from 'modules/listings/details/removeListing'
import { Trade } from 'modules/trades/api/tradesService'
import { P2PTradingContract } from 'modules/trades/contract/p2pTrading'
import { getTradeWishes } from 'modules/trades/getTradeWishes'
import { useTradeTransaction } from 'modules/trades/useTradeTransaction'
import { TxReceipt } from 'modules/transactions/types'
import { useAddress } from 'modules/wallet/useAddress'
import { useWonOffer } from './useWonOffer'

/** What the viewer can do with a trade, and the dialogs and transactions to do it. */
export const useTradeActions = (trade: Trade) => {
	const myAddress = useAddress()
	const sendTransaction = useTradeTransaction()
	const wonOffer = useWonOffer(trade)
	const { tradeId } = trade

	const runTransaction = (send: () => Promise<TxReceipt>) =>
		sendTransaction({ tradeId, send })

	const edit = async () => {
		const { openEditTradeDialog } =
			await import('app/trade-listing-details/editTradeDialog')
		const values = await openEditTradeDialog(trade)
		const { tokensWanted, nftsWanted } = getTradeWishes(values)

		await runTransaction(() =>
			P2PTradingContract.updateTrade(
				tradeId,
				values.comment,
				tokensWanted,
				nftsWanted,
			),
		)
	}

	const remove = () =>
		removeListing({
			consequence:
				'This action cannot be undone and you will lose any current counter offers!',
			remove: () =>
				runTransaction(() => P2PTradingContract.cancelAndWithdrawTrade(tradeId)),
			createHref: TRADE_CREATE_LISTING,
		})

	const withdrawWonAssets = async () => {
		if (!wonOffer) {
			return
		}

		await sendTransaction({
			tradeId,
			counterId: wonOffer.counterId,
			send: () => P2PTradingContract.withdrawPendingAssets(tradeId),
		})
	}

	return {
		permissions: {
			...getTradePermissions(trade, myAddress),
			canWithdrawWonAssets: Boolean(wonOffer),
		},
		edit,
		remove,
		withdrawWonAssets,
	}
}
