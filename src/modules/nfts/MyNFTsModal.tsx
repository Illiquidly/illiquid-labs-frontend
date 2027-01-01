import NiceModal from '@ebay/nice-modal-react'

import { useSubmitModal } from 'components/dialogs/useSubmitModal'
import { NFTBrowser } from './browser/NFTBrowser'
import { NFT } from './types'
import { useMyNFTs } from './useMyNFTs'
import { useNFTSelection } from './useNFTSelection'

interface Props {
	/** Label of the button that confirms the selection. Without it the NFTs are only shown. */
	submitLabel?: string
	initialNFTs?: NFT[]
}

/** NFTs of the connected wallet. With a `submitLabel`, resolves with the selected ones. */
const MyNFTsModal = NiceModal.create(
	({ submitLabel, initialNFTs = [] }: Props) => {
		const { submit } = useSubmitModal<NFT[]>()
		const { selectedNFTs, toggleNFT } = useNFTSelection(initialNFTs)
		const { ownedNFTs, ownedCollections, isPartialLoading, isFullLoading } =
			useMyNFTs()

		return (
			<NFTBrowser
				title='My NFTs'
				nfts={ownedNFTs}
				collections={ownedCollections}
				isSortable
				isLoading={isPartialLoading || (isFullLoading && !ownedNFTs.length)}
				selectedNFTs={selectedNFTs}
				onNFTClick={toggleNFT}
				action={
					submitLabel
						? { label: submitLabel, onClick: () => submit(selectedNFTs) }
						: undefined
				}
			/>
		)
	},
)

export default MyNFTsModal
