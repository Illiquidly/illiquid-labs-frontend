import { axios } from 'services/axios'

export type SupportedCollectionGetResponse = {
	collectionName: string
	collectionAddress: string
}

export class SupportedCollectionsService {
	static async getSupportedCollections(
		networkName: string,
	): Promise<SupportedCollectionGetResponse[]> {
		const response = (await axios.get(
			`/collections/registered-nfts/${networkName}/`,
		)) as { data: { [key: string]: { name: string; contract: string } } }

		return Object.values(response.data).map(({ contract, name }) => ({
			collectionName: name,
			collectionAddress: contract,
		}))
	}
}
