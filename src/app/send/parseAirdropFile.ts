import { isValidTerraAddress } from 'modules/blockchain/isValidTerraAddress'
import { keysToCamel } from 'utils/js/keysToCamel'
import { AirdropNFT } from './types'

/** Reads the NFTs and recipients from a CSV file. Throws with a readable reason if it can't. */
export const parseAirdropFile = async (file: File) => {
	const { parse } = await import('papaparse')
	const { data } = parse(await file.text(), {
		header: true,
		// Spreadsheets end the file with an empty line
		skipEmptyLines: 'greedy',
		transformHeader: header => header.trim(),
	})
	const nfts = keysToCamel<AirdropNFT[]>(data)

	if (!nfts.length) {
		throw new Error('CSV contains no values')
	}

	const hasAllFields = nfts.every(
		({ collectionAddress, recipient, tokenId }) =>
			collectionAddress && recipient && tokenId,
	)

	if (!hasAllFields) {
		throw new Error('CSV contains invalid fields.')
	}

	const hasValidAddresses = nfts.every(
		({ collectionAddress, recipient }) =>
			isValidTerraAddress(recipient) && isValidTerraAddress(collectionAddress),
	)

	if (!hasValidAddresses) {
		throw new Error('CSV contains invalid addresses')
	}

	return nfts
}
