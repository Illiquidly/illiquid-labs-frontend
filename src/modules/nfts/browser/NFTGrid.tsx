import { EmptyState } from 'components/ui/EmptyState'
import { useVerifiedCollections } from 'modules/collections/useVerifiedCollections'
import { getNFTKey } from 'modules/listings/assets'
import { NFTCard } from 'modules/nfts/NFTCard'
import { NFT } from 'modules/nfts/types'

interface Props {
	nfts: NFT[]
	selectedNFTs: NFT[]
	onNFTClick: (nft: NFT) => void
	emptyMessage: string
}

export const NFTGrid = ({
	nfts,
	selectedNFTs,
	onNFTClick,
	emptyMessage,
}: Props) => {
	const { isVerified } = useVerifiedCollections()
	const selectedKeys = new Set(selectedNFTs.map(getNFTKey))

	return (
		<div className='w-full md:overflow-auto md:pr-2.5'>
			{!nfts.length && <EmptyState message={emptyMessage} />}
			<div className='grid w-full grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-2 sm:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] sm:gap-4 md:gap-8'>
				{nfts.map(nft => (
					<NFTCard
						key={getNFTKey(nft)}
						nft={nft}
						isVerified={isVerified(nft.collectionAddress)}
						isChecked={selectedKeys.has(getNFTKey(nft))}
						onClick={() => onNFTClick(nft)}
					/>
				))}
			</div>
		</div>
	)
}
