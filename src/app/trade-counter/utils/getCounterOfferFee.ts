import { toBaseUnits } from 'modules/blockchain/amounts'
import { getDenomForCurrency } from 'modules/blockchain/denoms'
import { P2PTradingContract } from 'modules/trades/contract/p2pTrading'
import { TradeCounterFormValues } from 'modules/trades/types'

/** What withdrawing will cost if the trade is closed with this offer. */
export const getCounterOfferFee = (
	tradeId: number,
	{ selectedNFTs, tokenAmount, tokenName }: TradeCounterFormValues,
) => {
	const nfts = selectedNFTs.map(({ collectionAddress, tokenId }) => ({
		cw721Coin: { address: collectionAddress, tokenId },
	}))
	const coins = tokenAmount
		? [
				{
					coin: {
						amount: toBaseUnits(Number(tokenAmount)),
						denom: getDenomForCurrency(tokenName),
					},
				},
			]
		: []

	return P2PTradingContract.simulateTradeFee({
		tradeId,
		counterAssets: [...nfts, ...coins],
	})
}
