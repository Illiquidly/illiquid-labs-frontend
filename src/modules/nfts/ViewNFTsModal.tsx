import NiceModal from '@ebay/nice-modal-react'
import { ReactNode } from 'react'

import { useSubmitModal } from 'components/dialogs/useSubmitModal'
import { uniqBy } from 'utils/js/collections'
import { NFTBrowser } from './browser/NFTBrowser'
import { NFT } from './types'

interface Props {
	title?: string
	description?: ReactNode
	nfts: NFT[]
}

/** NFTs of a listing, offer or transfer. Resolves with the NFT the visitor clicks. */
const ViewNFTsModal = NiceModal.create(
	({ title = 'All NFTs', description, nfts }: Props) => {
		const { submit } = useSubmitModal<{ nft: NFT }>()

		return (
			<NFTBrowser
				title={title}
				description={description}
				nfts={nfts}
				collections={uniqBy(nfts, nft => nft.collectionAddress)}
				onNFTClick={nft => submit({ nft })}
			/>
		)
	},
)

export default ViewNFTsModal
