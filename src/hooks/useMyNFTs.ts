import { useModal } from '@ebay/nice-modal-react'
import { useQuery } from '@tanstack/react-query'
import { NFTS_SORT_VALUE } from 'components/shared/modals/my-nfts-modal/MyNFTsModal.model'
import { FULL_WALLET_NFTS, PARTIAL_WALLET_NFTS } from 'constants/useQueryKeys'
import { useMemo } from 'react'
import {
	NFT,
	WalletNFTsService,
	WALLET_NFT_STATE,
} from 'services/api/walletNFTsService'
import { asyncAction } from 'utils/js/asyncAction'
import { getNetworkName } from 'utils/blockchain/terraUtils'
import useAddress from './useAddress'

type UseMyNFTsFilters = {
	collectionAddresses: string[]
	name: string
	sort: NFTS_SORT_VALUE
}

const matchesCollection = (nft: NFT, collectionAddresses: string[]) => {
	if (!collectionAddresses.length) {
		return true
	}

	return collectionAddresses.includes(nft.collectionAddress)
}

const matchesName = (nft: NFT, name: string) => {
	if (!name) {
		return true
	}

	const nftName = (nft?.name || '').toLowerCase()
	const searchName = name.toLowerCase()

	return Boolean(nftName.match(`${searchName}.*`))
}

const compareNftNames = (left: NFT, right: NFT, sort: NFTS_SORT_VALUE) => {
	const direction = sort === NFTS_SORT_VALUE.ASCENDING ? 1 : -1
	const leftName = (left?.name || '').toLowerCase()
	const rightName = (right?.name || '').toLowerCase()

	return direction * leftName.localeCompare(rightName)
}

/** Loads the connected wallet's NFTs and applies modal filters. */
function useMyNFTs(filters: UseMyNFTsFilters) {
	const myAddress = useAddress()
	const networkName = getNetworkName()
	const modal = useModal()

	const {
		data: partialData,
		isLoading: partiallyLoading,
		refetch: refetchPartial,
	} = useQuery({
		queryKey: [PARTIAL_WALLET_NFTS, myAddress, modal.visible],
		queryFn: async () => {
			const [error, data] = await asyncAction(
				WalletNFTsService.requestUpdateNFTs(networkName, myAddress),
			)

			if (error) {
				return WalletNFTsService.requestNFTs(networkName, myAddress)
			}

			return data
		},
	})

	const { data: fullData, isLoading: fullyLoading } = useQuery({
		queryKey: [FULL_WALLET_NFTS, myAddress, partialData],
		queryFn: async () => {
			const data = await WalletNFTsService.requestNFTs(networkName, myAddress)
			const isUpdating = data.state === WALLET_NFT_STATE.isUpdating
			const isPartial = data.state === WALLET_NFT_STATE.Partial

			if (isUpdating) {
				return Promise.reject(new Error('Not loaded fully reject!'))
			}

			if (isPartial) {
				refetchPartial()
				return Promise.reject(new Error('Loaded partially return!'))
			}

			return data
		},
		enabled: Boolean(partialData) && Boolean(myAddress),
		retry: true,
	})

	const data = useMemo(() => fullData ?? partialData, [fullData, partialData])

	const ownedCollections = useMemo(() => data?.ownedCollections ?? [], [data])

	const ownedTokens = useMemo(() => data?.ownedTokens ?? [], [data])

	const ownedNFTs = useMemo(() => {
		return ownedTokens
			.filter(
				nft =>
					matchesCollection(nft, filters.collectionAddresses) &&
					matchesName(nft, filters.name),
			)
			.sort((left, right) => compareNftNames(left, right, filters.sort))
	}, [ownedTokens, filters.sort, filters.name, filters.collectionAddresses])

	return {
		ownedNFTs,
		ownedNFTCount: ownedTokens.length,
		ownedCollections,
		partiallyLoading,
		fullyLoading,
		fetchMyNFTs: refetchPartial,
	}
}

export default useMyNFTs
