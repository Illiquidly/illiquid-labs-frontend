'use client'

import { LinkButton } from 'components/ui/LinkButton'
import { getTradeCounterUrl, TRADE_LISTINGS } from 'constants/routes'
import { getTradeListing } from 'modules/listings/details/listing'
import { ListingDetails } from 'modules/listings/details/ListingDetails'
import { ListingDetailsStatus } from 'modules/listings/details/ListingDetailsStatus'
import { MainActionButton } from 'modules/listings/details/MainActionButton'
import { Trade } from 'modules/trades/api/tradesService'
import { LookingFor } from 'modules/trades/LookingFor'
import { CounterOffersTable } from 'modules/trades/offers/CounterOffersTable'
import { TradeCard } from 'modules/trades/TradeCard'
import { useTradeDetail } from 'modules/trades/useTradeDetail'
import { CLOSED_STATES } from './constants'
import { useTradeActions } from './hooks/useTradeActions'
import { getSimilarTradesQuery } from './utils/getSimilarTradesQuery'

interface TradeProps {
	trade: Trade
}

/** What the owner wants in return. */
const Wishes = ({ trade }: TradeProps) => {
	const { lookingFor } = trade.tradeInfo.additionalInfo

	return (
		lookingFor?.length > 0 && (
			<div className='flex py-2'>
				<LookingFor variant='details' lookingFor={lookingFor} />
			</div>
		)
	)
}

const MakeOfferLink = ({ trade }: TradeProps) => (
	<div className='flex py-2'>
		<LinkButton
			size='extraLarge'
			href={getTradeCounterUrl(trade.tradeId)}
			variant='gradient'
		>
			Make offer
		</LinkButton>
	</div>
)

const TradeDetails = ({ trade }: TradeProps) => {
	const actions = useTradeActions(trade)
	const { canMakeOffer, canWithdrawWonAssets } = actions.permissions

	return (
		<ListingDetails
			listing={getTradeListing(trade)}
			isAvailable={!CLOSED_STATES.includes(trade.tradeInfo.state)}
			listingsHref={TRADE_LISTINGS}
			ownerActions={actions}
			activity={{
				title: 'Counter Offers',
				table: <CounterOffersTable trade={trade} />,
			}}
			similarListings={{
				title: 'Trade Listings You Might Like',
				getQuery: request => getSimilarTradesQuery(trade.tradeId, request),
				Card: TradeCard,
			}}
		>
			<Wishes trade={trade} />
			{canMakeOffer && <MakeOfferLink trade={trade} />}
			<MainActionButton
				actions={[
					{
						label: 'Withdraw',
						isAllowed: canWithdrawWonAssets,
						onClick: actions.withdrawWonAssets,
					},
				]}
			/>
		</ListingDetails>
	)
}

interface Props {
	tradeId: string
}

export const TradeDetailsView = ({ tradeId }: Props) => {
	const { data: trade, isLoading } = useTradeDetail(tradeId)

	if (!trade?.tradeInfo) {
		return <ListingDetailsStatus isLoading={isLoading} />
	}

	return <TradeDetails trade={trade} />
}
