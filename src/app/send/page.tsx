import type { Metadata } from 'next'

import { SEND_TYPE } from 'modules/transfers/sendTypes'
import { getSearchParam, SearchParams } from 'server/searchParams'
import { SendFlow } from './SendFlow'

export const metadata: Metadata = { title: 'Send NFTs' }

interface Props {
	searchParams: SearchParams
}

const Page = async ({ searchParams }: Props) => {
	const type = await getSearchParam(searchParams, 'type')
	const sendType =
		type === SEND_TYPE.AIRDROP ? SEND_TYPE.AIRDROP : SEND_TYPE.MULTISEND

	// A different type has different steps, so the form starts over when it changes.
	return <SendFlow key={sendType} sendType={sendType} />
}

export default Page
