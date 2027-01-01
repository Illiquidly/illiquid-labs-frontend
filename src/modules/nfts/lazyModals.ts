import { lazyModal } from 'components/dialogs/lazyModal'
import { NFT } from './types'

export const MyNFTsModal = lazyModal<NFT[]>()(() => import('./MyNFTsModal'))

export const ViewNFTsModal = lazyModal<{ nft: NFT }>()(
	() => import('./ViewNFTsModal'),
)
