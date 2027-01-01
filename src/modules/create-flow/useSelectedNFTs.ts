import { useFormContext } from 'react-hook-form'

import { getNFTKey } from 'modules/listings/assets'
import { NFT } from 'modules/nfts/types'

interface SelectedNFTsValues {
	selectedNFTs: NFT[]
	coverNFT?: NFT
}

/** NFTs picked in the surrounding form, and which of them is the cover. */
export const useSelectedNFTs = () => {
	const { setValue, watch } = useFormContext<SelectedNFTsValues>()
	const [selectedNFTs, coverNFT] = watch(['selectedNFTs', 'coverNFT'])
	const coverKey = coverNFT && getNFTKey(coverNFT)

	return selectedNFTs.map(nft => {
		const key = getNFTKey(nft)

		return {
			key,
			nft,
			isCover: key === coverKey,
			makeCover: () => setValue('coverNFT', nft),
		}
	})
}
