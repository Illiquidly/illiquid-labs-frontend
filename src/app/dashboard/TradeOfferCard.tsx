import { getTradeUrl } from 'constants/routes'
import { getTradeListing } from 'modules/listings/details/listing'
import { Trade } from 'modules/trades/api/tradesService'
import { LookingFor } from 'modules/trades/LookingFor'
import { CounterOffersTable } from 'modules/trades/offers/CounterOffersTable'
import { TRADE_BADGE_BY_STATE } from 'modules/trades/tradeListingStates'
import { OfferCard } from './OfferCard'

interface Props {
	listing: Trade
}

export const TradeOfferCard = ({ listing: trade }: Props) => (
	<OfferCard
		href={getTradeUrl(trade.tradeId)}
		listing={getTradeListing(trade)}
		stateBadge={TRADE_BADGE_BY_STATE[trade.tradeInfo.state]}
		table={<CounterOffersTable isAttachedToCard trade={trade} />}
	>
		<LookingFor lookingFor={trade.tradeInfo.additionalInfo?.lookingFor} />
	</OfferCard>
)
