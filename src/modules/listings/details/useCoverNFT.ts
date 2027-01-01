import { useState } from 'react'

import { openModal } from 'components/dialogs/openModal'
import { ViewNFTsModal } from 'modules/nfts/lazyModals'
import { NFT } from 'modules/nfts/types'

/** NFT shown on a details page: the listing's cover until the visitor picks another one. */
export const useCoverNFT = (cover: NFT | undefined, nfts: NFT[]) => {
	const [pickedNFT, setPickedNFT] = useState<NFT>()

	const pickNFT = async () => {
		const { nft } = await openModal(ViewNFTsModal, { nfts })

		setPickedNFT(nft)
	}

	return { nft: pickedNFT ?? cover, pickNFT }
}
