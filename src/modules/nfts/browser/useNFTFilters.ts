import { useMemo, useState } from 'react'

import { Collection, NFT } from 'modules/nfts/types'
import { FilterOption } from 'types/options'
import { SORT, SORT_OPTIONS, sortByName } from './nftSort'

interface Options {
	nfts: NFT[]
	collections: Collection[]
	/** Without it the NFTs keep their order. */
	isSortable: boolean
}

export type NFTFilters = ReturnType<typeof useNFTFilters>['filters']

/** Search, collection filter and sort order of the NFT browser, and the NFTs they leave. */
export const useNFTFilters = ({ nfts, collections, isSortable }: Options) => {
	const [search, setSearch] = useState('')
	const [sort, setSort] = useState<SORT>(SORT.Ascending)
	const [selectedCollections, setSelectedCollections] = useState<FilterOption[]>(
		[],
	)

	const collectionOptions = collections.map(
		({ collectionName, collectionAddress }) => ({
			label: collectionName,
			value: collectionAddress,
		}),
	)

	const visibleNFTs = useMemo(() => {
		const addresses = selectedCollections.map(({ value }) => value)
		const matchingNFTs = nfts.filter(({ collectionAddress, name = '' }) => {
			if (addresses.length && !addresses.includes(collectionAddress)) {
				return false
			}

			return name.toLowerCase().includes(search.toLowerCase())
		})

		return isSortable ? sortByName(matchingNFTs, sort) : matchingNFTs
	}, [nfts, selectedCollections, search, isSortable, sort])

	return {
		visibleNFTs,
		filters: {
			search,
			onSearchChange: setSearch,
			sort: isSortable
				? { value: sort, options: SORT_OPTIONS, onChange: setSort }
				: undefined,
			collections: {
				value: selectedCollections,
				options: collectionOptions,
				onChange: setSelectedCollections,
			},
		},
	}
}
