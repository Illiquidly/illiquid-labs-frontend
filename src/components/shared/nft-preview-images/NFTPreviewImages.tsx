import React from 'react'
import { Img } from 'react-image'

import ImagePlaceholder from 'assets/images/ImagePlaceholder'
import { NFT } from 'services/api/walletNFTsService'

interface NFTPreviewImagesProps {
	nfts: NFT[]
	previewItemsLimit?: number
}

function NFTPreviewImages({
	nfts,
	previewItemsLimit = 4,
}: NFTPreviewImagesProps) {
	return (
		<div className='flex h-6 items-center gap-0.5 overflow-hidden px-1 text-xs font-bold not-italic'>
			{(nfts || []).slice(0, previewItemsLimit).map(nft => (
				<div
					key={`${nft.collectionAddress}_${nft.tokenId}`}
					className='flex h-6 w-6 items-center justify-center overflow-hidden rounded-md bg-dark400'
				>
					{nft?.imageUrl?.every(img => img === '') ? (
						<ImagePlaceholder width='18px' height='18px' />
					) : (
						<Img
							src={nft?.imageUrl ?? []}
							className='h-full w-full overflow-hidden'
						/>
					)}
				</div>
			))}

			{(nfts || []).slice(previewItemsLimit).length ? (
				<div className='flex h-6 w-6 items-center justify-center overflow-hidden rounded-md bg-dark400'>
					+{(nfts || []).slice(previewItemsLimit).length}
				</div>
			) : (
				''
			)}
		</div>
	)
}

NFTPreviewImages.defaultProps = {
	previewItemsLimit: 4,
}

export default NFTPreviewImages
