import { NetworkName } from 'types/common'

export const walletNFTKeys = {
	partial: (networkName: NetworkName, address: string) =>
		['wallet-nfts', 'partial', networkName, address] as const,
	/** `partialUpdatedAt` restarts the polling whenever a new partial result arrives. */
	full: (networkName: NetworkName, address: string, partialUpdatedAt: number) =>
		['wallet-nfts', 'full', networkName, address, partialUpdatedAt] as const,
}
