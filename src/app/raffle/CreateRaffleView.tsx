'use client'

import { CreateFlow } from 'modules/create-flow/CreateFlow'
import { RAFFLE_FLOW } from './raffleFlow'
import { useCreateRaffle } from './useCreateRaffle'

export const CreateRaffleView = () => {
	const createRaffle = useCreateRaffle()

	return <CreateFlow flow={RAFFLE_FLOW} onSubmit={createRaffle} />
}
