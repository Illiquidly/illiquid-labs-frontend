import { useFormContext } from 'react-hook-form'

import { openModal } from 'components/dialogs/openModal'
import { MyNFTsModal } from 'modules/nfts/lazyModals'
import { NFT } from 'modules/nfts/types'

/** NFTs picked in the surrounding form, and a function that opens the picker. */
export const useSelectNFTs = (submitLabel: string) => {
	const { setValue, watch } = useFormContext<{
		selectedNFTs: NFT[]
		coverNFT?: NFT
	}>()
	const selectedNFTs = watch('selectedNFTs')

	const selectNFTs = async () => {
		const nfts = await openModal(MyNFTsModal, {
			submitLabel,
			initialNFTs: selectedNFTs,
		})

		setValue('selectedNFTs', nfts, { shouldValidate: true })
		setValue('coverNFT', nfts[0])
	}

	return { selectedNFTs, selectNFTs }
}
