import { getNFTKey } from 'modules/listings/assets'
import { NFTImage } from 'modules/nfts/NFTImage'
import { NFT } from 'modules/nfts/types'

const MAX_PREVIEWS = 4

interface Props {
	nfts: NFT[]
}

/** Small thumbnails of the NFTs in a listing, overlaid on its cover image. */
export const ListingImagePreviews = ({ nfts }: Props) => {
	const hiddenCount = nfts.length - MAX_PREVIEWS

	if (!nfts.length) {
		return null
	}

	return (
		<div className='absolute bottom-2 z-listing-overlay mx-auto flex'>
			<div className='flex h-[41px] max-w-[166px] flex-1 items-center gap-1 overflow-hidden rounded bg-[rgba(72,74,77,0.3)] px-1 text-xs font-bold backdrop-blur-[24px]'>
				{nfts.slice(0, MAX_PREVIEWS).map(nft => (
					<div
						key={getNFTKey(nft)}
						className='flex aspect-square h-[31px] items-center justify-center overflow-hidden rounded'
					>
						<NFTImage
							imageUrl={nft.imageUrl}
							className='z-listing-img max-h-full max-w-full overflow-hidden transition-transform duration-200 hover:scale-[1.02]'
						/>
					</div>
				))}
				{hiddenCount > 0 && `+${hiddenCount}`}
			</div>
		</div>
	)
}
