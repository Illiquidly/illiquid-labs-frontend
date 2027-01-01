import { CONTRACT_NAME } from 'constants/addresses'
import terraUtils from 'utils/blockchain/terraUtils'
import { keysToCamel } from 'utils/js/keysToCamel'
import { Contract } from '../shared'

type Binary = string
type EmbeddedLogo =
	| {
			svg: Binary
	  }
	| {
			png: Binary
	  }

type Logo =
	| {
			url: string
	  }
	| {
			embedded: EmbeddedLogo
	  }
export interface Metadata {
	contractAddress?: string | null
	discord?: string | null
	email?: string | null
	externalUrl?: string | null
	github?: string | null
	image?: string | null
	imageData?: Logo | null
	name?: string | null
	parentTokenId?: string | null
	pgpPublicKey?: string | null
	publicBio?: string | null
	publicName?: string | null
	telegram?: string | null
	twitter?: string | null
	[k: string]: unknown
}
interface ReverseRecordResponse {
	name: string
	tokenId: string
	[k: string]: unknown
}
interface ReverseRecordsItemResponse {
	address: string
	record?: ReverseRecordResponse | null
	[k: string]: unknown
}
interface ReverseRecordsResponse {
	records: ReverseRecordsItemResponse[]
	[k: string]: unknown
}

export interface NftInfoResponse {
	extension: Metadata
	tokenUri?: string | null
	[k: string]: unknown
}

class NameServiceContract extends Contract {
	static async reverseRecords(
		addresses: string[],
	): Promise<ReverseRecordsResponse> {
		const contractAddress = terraUtils.getContractAddress(
			CONTRACT_NAME.nameService,
		)

		const response = await terraUtils.sendQuery(contractAddress, {
			reverse_records: {
				addresses,
			},
		})

		return keysToCamel(response)
	}

	static async getDomainInfo(tokenId: string): Promise<NftInfoResponse> {
		const contractAddress = terraUtils.getContractAddress(
			CONTRACT_NAME.nameService,
		)

		const response = await terraUtils.sendQuery(contractAddress, {
			nft_info: {
				token_id: tokenId,
			},
		})

		return keysToCamel(response)
	}
}

export default NameServiceContract
