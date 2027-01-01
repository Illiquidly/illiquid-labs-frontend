'use client'

import { CreateFlow } from 'modules/create-flow/CreateFlow'
import { TRADE_FLOW } from './tradeFlow'
import { useCreateTrade } from './useCreateTrade'

export const CreateTradeView = () => {
	const createTrade = useCreateTrade()

	return <CreateFlow flow={TRADE_FLOW} onSubmit={createTrade} />
}
