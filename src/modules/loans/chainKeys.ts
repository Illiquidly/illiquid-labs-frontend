import { NetworkName } from 'types/common'

export const chainKeys = {
	latestBlock: (networkName: NetworkName) =>
		['chain', 'latest-block', networkName] as const,
}
