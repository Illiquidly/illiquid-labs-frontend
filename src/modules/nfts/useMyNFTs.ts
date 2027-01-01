import { useQuery } from '@tanstack/react-query'

import { useAddress } from 'modules/wallet/useAddress'
import { useNetworkName } from 'modules/wallet/useWallet'
import { asyncAction } from 'utils/js/asyncAction'
import { walletNFTKeys } from './walletNFTKeys'
import { WALLET_NFT_STATE, WalletNFTsService } from './walletNFTsService'

/** The wallet may have changed since the picker was last open. */
const NO_CACHE = { gcTime: 0, staleTime: 0 }

const getPartialNFTs = async (networkName: string, address: string) => {
	const [error, data] = await asyncAction(
		WalletNFTsService.requestUpdateNFTs(networkName, address),
	)

	if (error || !data) {
		return WalletNFTsService.requestNFTs(networkName, address)
	}

	return data
}

/**
 * NFTs of the connected wallet. The backend indexes wallets in steps, so this
 * shows the first partial result and polls until the index is complete.
 */
export function useMyNFTs() {
	const myAddress = useAddress()
	const networkName = useNetworkName()

	const {
		data: partialData,
		dataUpdatedAt: partialUpdatedAt,
		isLoading: isPartialLoading,
		refetch: refetchPartial,
	} = useQuery({
		queryKey: walletNFTKeys.partial(networkName, myAddress),
		queryFn: () => getPartialNFTs(networkName, myAddress),
		...NO_CACHE,
	})

	const { data: fullData, isLoading: isFullLoading } = useQuery({
		queryKey: walletNFTKeys.full(networkName, myAddress, partialUpdatedAt),
		queryFn: async () => {
			const data = await WalletNFTsService.requestNFTs(networkName, myAddress)

			if (data.state === WALLET_NFT_STATE.Updating) {
				throw new Error('The backend is still indexing this wallet')
			}

			if (data.state === WALLET_NFT_STATE.Partial) {
				refetchPartial()
				throw new Error('Only part of this wallet is indexed')
			}

			return data
		},
		enabled: Boolean(partialData),
		// Errors above mean "not ready yet", so this keeps polling with a growing delay.
		retry: true,
		...NO_CACHE,
	})

	const data = fullData ?? partialData

	return {
		ownedNFTs: data?.ownedTokens ?? [],
		ownedCollections: data?.ownedCollections ?? [],
		isPartialLoading,
		isFullLoading,
	}
}
