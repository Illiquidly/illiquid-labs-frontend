import { NFT } from 'modules/nfts/types'
import { APIGetAllResponse, APIPagination, NetworkName } from 'types/common'
import { buildListQuery, whereIn } from 'utils/api/crudFilters'
import { apiClient } from 'utils/http/clients'

interface SentAsset {
	id: number
	sender: string
	recipient: string
	cw721Token: NFT
}

export interface SendTransaction {
	id: number
	network: NetworkName
	blockHeight: number
	date: string
	txHash: string
	memo: string
	sentAssets: SentAsset[]
}

interface SenderFilters {
	/** Part of the memo, such as the `SEND_TYPE` that our transfers start with. */
	memo?: string
	senders?: string[]
}

const getAllTransactions = async (
	network: string,
	filters?: SenderFilters,
	pagination?: APIPagination,
) => {
	const whereMemo = filters?.memo ? [{ memo: { $contL: filters.memo } }] : []

	const query = buildListQuery({
		conditions: [
			{ network },
			...whereMemo,
			...whereIn('sentAssets.sender', filters?.senders),
		],
		pagination,
	})

	return apiClient.get<APIGetAllResponse<SendTransaction>>(
		`nft-transfer-transactions?${query}`,
	)
}

/** Asks the backend to index the latest transfers from chain. */
const requestUpdate = async (network: string) =>
	apiClient.patch(`nft-transfer-transactions/update/${network}`)

export const SenderService = { getAllTransactions, requestUpdate }
