import { useState } from 'react'

import { getNFTKey } from 'modules/listings/assets'
import { NFT } from './types'

/** NFTs picked in a dialog. Toggling a picked one removes it. */
export const useNFTSelection = (initialNFTs: NFT[]) => {
	const [selectedNFTs, setSelectedNFTs] = useState(initialNFTs)

	const toggleNFT = (nft: NFT) => {
		const otherNFTs = selectedNFTs.filter(
			selectedNFT => getNFTKey(selectedNFT) !== getNFTKey(nft),
		)
		const wasSelected = otherNFTs.length < selectedNFTs.length

		setSelectedNFTs(wasSelected ? otherNFTs : [...selectedNFTs, nft])
	}

	return { selectedNFTs, toggleNFT }
}
