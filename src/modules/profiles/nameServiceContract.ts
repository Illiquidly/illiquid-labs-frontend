import { CONTRACT_NAME } from 'modules/blockchain/contractAddresses'
import { getContractAddress } from 'modules/blockchain/getContractAddress'
import { queryContract } from 'modules/blockchain/lcd'
import { keysToCamel } from 'utils/js/keysToCamel'

/** Public profile stored on a name-service domain. */
export interface NameServiceProfile {
	name?: string
	publicName?: string | null
	publicBio?: string | null
	image?: string
	discord?: string | null
	telegram?: string | null
	twitter?: string | null
	email?: string | null
	github?: string | null
}

interface ReverseRecords {
	records: {
		address: string
		record?: { name: string; tokenId: string } | null
	}[]
}

const queryNameService = (query: object) =>
	queryContract(getContractAddress(CONTRACT_NAME.nameService), query)

/** Primary domain of each address, in the same order. */
const reverseRecords = async (addresses: string[]) => {
	const response = await queryNameService({ reverse_records: { addresses } })

	return keysToCamel<ReverseRecords>(response)
}

const getProfile = async (tokenId: string) => {
	const response = await queryNameService({ nft_info: { token_id: tokenId } })

	return keysToCamel<{ extension: NameServiceProfile }>(response).extension
}

export const NameServiceContract = { reverseRecords, getProfile }
