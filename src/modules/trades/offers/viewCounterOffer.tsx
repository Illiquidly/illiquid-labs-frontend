import { openModal } from 'components/dialogs/openModal'
import { getCoins, getNFTs } from 'modules/listings/assets'
import { ViewNFTsModal } from 'modules/nfts/lazyModals'
import { CounterTrade } from 'modules/trades/api/counterTradesService'
import { getShortText } from 'utils/js/getShortText'

const ADDRESS_LETTERS = 8

interface OfferSummaryProps {
	offer: CounterTrade
}

/** Who made an offer, their comment, and the tokens in it. */
const OfferSummary = ({ offer }: OfferSummaryProps) => {
	const { owner, additionalInfo, associatedAssets } = offer.tradeInfo

	return (
		<>
			<div className='text-sm font-bold leading-5'>
				{getShortText(owner, ADDRESS_LETTERS)}
			</div>
			<div className='text-xs leading-4 text-gray700'>
				{`''${additionalInfo?.ownerComment?.comment ?? ''}''`}
			</div>
			{getCoins(associatedAssets).map(({ amount, currency }) => (
				<div
					key={currency}
					className='font-heebo text-sm font-medium leading-5 text-gray600'
				>{`${amount} ${currency}`}</div>
			))}
		</>
	)
}

/** Shows the NFTs, tokens and comment of an offer in a dialog. */
export const viewCounterOffer = (offer: CounterTrade) =>
	openModal(ViewNFTsModal, {
		title: 'Counter Offer',
		nfts: getNFTs(offer.tradeInfo.associatedAssets),
		description: <OfferSummary offer={offer} />,
	})
