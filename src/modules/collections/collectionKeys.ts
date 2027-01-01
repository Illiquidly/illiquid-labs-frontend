import { NetworkName } from 'types/common'

export const collectionKeys = {
	verified: (networkName: NetworkName) =>
		['collections', 'verified', networkName] as const,
}
