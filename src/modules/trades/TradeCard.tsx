import { getTradeUrl } from 'constants/routes'
import { ListingCard } from 'modules/listings/card/ListingCard'
import { getTradeListing } from 'modules/listings/details/listing'
import { ListingCardProps } from 'modules/listings/types'
import { Trade } from './api/tradesService'
import { LookingFor } from './LookingFor'
import { TRADE_BADGE_BY_STATE } from './tradeListingStates'

export const TradeCard = ({
	listing: trade,
	isCompact,
	isPriority,
}: ListingCardProps<Trade>) => {
	const { tradeId, tradeInfo } = trade

	return (
		<ListingCard
			listing={getTradeListing(trade)}
			href={getTradeUrl(tradeId)}
			isPriority={isPriority}
			stateBadge={TRADE_BADGE_BY_STATE[tradeInfo.state]}
		>
			{!isCompact && (
				<LookingFor lookingFor={tradeInfo.additionalInfo?.lookingFor} />
			)}
		</ListingCard>
	)
}
