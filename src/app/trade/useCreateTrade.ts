import { getTradeUrl } from 'constants/routes'
import { VISIBILITY_TYPE } from 'modules/trades/constants'
import { P2PTradingContract } from 'modules/trades/contract/p2pTrading'
import { getTradeWishes } from 'modules/trades/getTradeWishes'
import { TradeFormValues } from 'modules/trades/types'
import { useTradeTransaction } from 'modules/trades/useTradeTransaction'

export const useCreateTrade = () => {
	const runTransaction = useTradeTransaction()

	return async (values: TradeFormValues) => {
		const { selectedNFTs, coverNFT, comment, visibilityType, walletAddress } =
			values

		const { tradeId, txTerraFinderUrl } = await runTransaction({
			send: () =>
				P2PTradingContract.listTradeOffers([
					{
						...getTradeWishes(values),
						nfts: selectedNFTs,
						previewNFT: coverNFT,
						comment,
						whitelistedUsers:
							visibilityType === VISIBILITY_TYPE.PRIVATE ? [walletAddress] : [],
					},
				]),
		})

		return {
			transactionUrl: txTerraFinderUrl,
			listingPath: getTradeUrl(tradeId),
		}
	}
}
