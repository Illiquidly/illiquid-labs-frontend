'use client'

import { FormProvider } from 'react-hook-form'

import { getTradeUrl } from 'constants/routes'
import { getTradeListing } from 'modules/listings/details/listing'
import { ListingDetailsStatus } from 'modules/listings/details/ListingDetailsStatus'
import { MakeOffer } from 'modules/offers/MakeOffer'
import { Trade } from 'modules/trades/api/tradesService'
import { useTradeDetail } from 'modules/trades/useTradeDetail'
import { CounterOfferForm } from './CounterOfferForm'
import { useTradeCounterForm } from './hooks/useTradeCounterForm'

interface TradeCounterProps {
	trade: Trade
}

const TradeCounter = ({ trade }: TradeCounterProps) => {
	const { formMethods, handleSubmit } = useTradeCounterForm(trade)

	return (
		<FormProvider {...formMethods}>
			<MakeOffer
				title='Submit a counter offer'
				listing={getTradeListing(trade)}
				listingHref={getTradeUrl(trade.tradeId)}
				onSubmit={handleSubmit}
			>
				<CounterOfferForm />
			</MakeOffer>
		</FormProvider>
	)
}

interface Props {
	tradeId: string
}

export const TradeCounterView = ({ tradeId }: Props) => {
	const { data: trade, isLoading } = useTradeDetail(tradeId)

	if (!trade?.tradeInfo) {
		return <ListingDetailsStatus isLoading={isLoading} />
	}

	return <TradeCounter trade={trade} />
}
