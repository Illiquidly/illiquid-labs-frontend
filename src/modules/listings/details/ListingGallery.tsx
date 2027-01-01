import { Button } from 'components/ui/button/Button'
import { getNFTKey } from 'modules/listings/assets'
import { LikeButton } from 'modules/listings/card/LikeButton'
import { NFTImage } from 'modules/nfts/NFTImage'
import { NFT } from 'modules/nfts/types'
import { Listing } from './listing'

const MAX_PREVIEWS = 4

const PREVIEW_CLASS =
	'flex h-6 w-6 items-center justify-center overflow-hidden rounded-md bg-dark400'

interface ArtworkProps {
	listing: Listing
	nft?: NFT
}

const Artwork = ({ listing, nft }: ArtworkProps) => (
	<div className='relative flex aspect-square items-center justify-center overflow-hidden rounded-modal bg-dark400'>
		<NFTImage
			imageUrl={nft?.imageUrl}
			isPriority
			placeholderClassName='h-[57.87px] w-[61.56px]'
			className='absolute z-listing-img max-h-full max-w-full overflow-hidden'
		/>
		<LikeButton listing={listing} />
	</div>
)

interface PreviewsProps {
	nfts: NFT[]
}

/** Row of tiny NFT thumbnails, and a count of the ones that don't fit. */
const Previews = ({ nfts }: PreviewsProps) => {
	const hiddenCount = nfts.length - MAX_PREVIEWS

	return (
		<div className='flex h-6 items-center gap-0.5 overflow-hidden px-1 text-xs font-bold '>
			{nfts.slice(0, MAX_PREVIEWS).map(nft => (
				<div key={getNFTKey(nft)} className={PREVIEW_CLASS}>
					<NFTImage
						imageUrl={nft.imageUrl}
						className='h-full w-full overflow-hidden'
					/>
				</div>
			))}
			{hiddenCount > 0 && <div className={PREVIEW_CLASS}>+{hiddenCount}</div>}
		</div>
	)
}

interface Props {
	listing: Listing
	/** NFT of the listing that is currently shown. */
	nft?: NFT
	onViewAll: () => void
}

/** Large NFT image with a like button, and a button to browse every NFT in the listing. */
export const ListingGallery = ({ listing, nft, onViewAll }: Props) => (
	<>
		<Artwork listing={listing} nft={nft} />
		<div className='flex py-2'>
			<Button fullWidth variant='dark' onClick={onViewAll}>
				<div className='flex items-center'>
					<Previews nfts={listing.nfts} />
					<div>View all NFTs</div>
				</div>
			</Button>
		</div>
	</>
)
