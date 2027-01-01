import { getCoins, getNFTs } from 'modules/listings/assets'
import { ExchangePreview, WithdrawalFee } from 'modules/offers/ExchangePreview'
import { OfferedAssets } from 'modules/offers/OfferedAssets'
import { CounterTrade } from 'modules/trades/api/counterTradesService'
import { Trade } from 'modules/trades/api/tradesService'
import { getShortText } from 'utils/js/getShortText'

const ADDRESS_LETTERS = 6

interface Props {
	trade: Trade
	offer: CounterTrade
	fee: WithdrawalFee
}

/** What the owner of a trade gives and gets by accepting an offer. */
export const AcceptOfferPreview = ({ trade, offer, fee }: Props) => {
	const { owner, associatedAssets } = offer.tradeInfo

	return (
		<ExchangePreview
			left={{
				title: 'Your listing',
				content: <OfferedAssets nfts={getNFTs(trade.tradeInfo.associatedAssets)} />,
			}}
			right={{
				title: `${getShortText(owner, ADDRESS_LETTERS)}'s offer`,
				content: (
					<OfferedAssets
						nfts={getNFTs(associatedAssets)}
						coins={getCoins(associatedAssets)}
					/>
				),
			}}
			fee={fee}
		/>
	)
}
