import { getNFTs } from 'modules/listings/assets'
import { TOKEN_AMOUNT_DECIMALS } from 'modules/offers/constants'
import { ExchangePreview, WithdrawalFee } from 'modules/offers/ExchangePreview'
import { OfferedAssets } from 'modules/offers/OfferedAssets'
import { Trade } from 'modules/trades/api/tradesService'
import { TradeCounterFormValues } from 'modules/trades/types'
import { getShortText } from 'utils/js/getShortText'

const ADDRESS_LETTERS = 6

const getOfferedCoins = ({ tokenAmount, tokenName }: TradeCounterFormValues) =>
	tokenAmount
		? [
				{
					amount: Number(tokenAmount).toFixed(TOKEN_AMOUNT_DECIMALS),
					currency: tokenName,
				},
			]
		: []

interface Props {
	trade: Trade
	offer: TradeCounterFormValues
	fee: WithdrawalFee
}

/** What the user gives and gets if their counter offer is accepted. */
export const CounterOfferPreview = ({ trade, offer, fee }: Props) => {
	const { owner, associatedAssets } = trade.tradeInfo

	return (
		<ExchangePreview
			left={{
				title: 'Your offer',
				content: (
					<OfferedAssets nfts={offer.selectedNFTs} coins={getOfferedCoins(offer)} />
				),
			}}
			right={{
				title: `${getShortText(owner, ADDRESS_LETTERS)}'s listing`,
				content: <OfferedAssets nfts={getNFTs(associatedAssets)} />,
			}}
			fee={fee}
		/>
	)
}
