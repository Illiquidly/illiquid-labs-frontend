import { Collection } from 'modules/nfts/types'
import { apiClient } from 'utils/http/clients'

const getSupportedCollections = async (
	networkName: string,
): Promise<Collection[]> => {
	const collections = await apiClient.get<
		Record<string, { name: string; contract: string }>
	>(`collections/registered-nfts/${networkName}/`)

	return Object.values(collections).map(({ contract, name }) => ({
		collectionName: name,
		collectionAddress: contract,
	}))
}

export const SupportedCollectionsService = { getSupportedCollections }
