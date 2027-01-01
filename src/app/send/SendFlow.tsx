'use client'

import { CreateFlow } from 'modules/create-flow/CreateFlow'
import { SEND_TYPE } from 'modules/transfers/sendTypes'
import { useSendNFTs } from './hooks/useSendNFTs'
import { FLOW_BY_SEND_TYPE } from './sendFlows'

interface Props {
	sendType: SEND_TYPE
}

export const SendFlow = ({ sendType }: Props) => {
	const sendNFTs = useSendNFTs(sendType)

	return <CreateFlow flow={FLOW_BY_SEND_TYPE[sendType]} onSubmit={sendNFTs} />
}
