import { useFormContext } from 'react-hook-form'

import { openModal } from 'components/dialogs/openModal'
import { MyNFTsModal } from 'modules/nfts/lazyModals'
import { TradeCounterFormValues } from 'modules/trades/types'

/** NFTs in the counter offer form, and a way to pick them from the wallet. */
export const useOfferedNFTs = () => {
	const { setValue, watch } = useFormContext<TradeCounterFormValues>()
	const selectedNFTs = watch('selectedNFTs')

	const selectNFTs = async () => {
		const nfts = await openModal(MyNFTsModal, {
			submitLabel: 'Add NFTs to Offer',
			initialNFTs: selectedNFTs,
		})

		setValue('selectedNFTs', nfts, { shouldValidate: true })
	}

	return { selectedNFTs, selectNFTs }
}
