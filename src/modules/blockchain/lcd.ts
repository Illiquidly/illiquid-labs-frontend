import { LCD_URLS } from 'constants/core'
import { getChainId } from 'modules/wallet/walletStore'
import { createHttpClient } from 'utils/http/httpClient'

interface Block {
	header: { height: string; time: string }
}

const getLcdClient = () => createHttpClient(LCD_URLS[getChainId()])

/** Runs a read-only smart contract query over REST, without loading the Terra SDK. */
export const queryContract = async <T>(
	contractAddress: string,
	query: object,
): Promise<T> => {
	const client = getLcdClient()
	const encodedQuery = btoa(JSON.stringify(query))
	const { data } = await client.get<{ data: T }>(
		`cosmwasm/wasm/v1/contract/${contractAddress}/smart/${encodedQuery}`,
	)

	return data
}

export const getLatestBlockHeight = async () => {
	const client = getLcdClient()
	const { block } = await client.get<{ block: Block }>(
		'cosmos/base/tendermint/v1beta1/blocks/latest',
	)

	return block.header.height
}
