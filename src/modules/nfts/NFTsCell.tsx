import { getNFTKey } from 'modules/listings/assets'
import { NFTImage } from './NFTImage'
import { NFT } from './types'

interface Props {
	nfts: NFT[]
	visibleCount: number
}

/** Table cell with NFT thumbnails, and a count of the ones that don't fit. */
export const NFTsCell = ({ nfts, visibleCount }: Props) => {
	const hiddenCount = nfts.length - visibleCount

	return (
		<div className='flex max-w-[144px] flex-1 justify-start'>
			<div className='flex h-[41px] w-[166px] flex-1 items-center gap-1 overflow-hidden px-1 text-xs font-bold'>
				{nfts.slice(0, visibleCount).map(nft => (
					<div
						key={getNFTKey(nft)}
						className='flex aspect-square h-[31px] items-center justify-center overflow-hidden rounded'
					>
						<NFTImage
							imageUrl={nft.imageUrl}
							className='z-listing-img max-h-full max-w-full overflow-hidden'
						/>
					</div>
				))}
				{hiddenCount > 0 && `+${hiddenCount}`}
			</div>
		</div>
	)
}
