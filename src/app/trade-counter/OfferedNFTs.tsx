import Image from 'next/image'

import selectNFTsImage from 'assets/images/select-nfts.webp'
import { Button } from 'components/ui/button/Button'
import { getNFTKey } from 'modules/listings/assets'
import { NFTImage } from 'modules/nfts/NFTImage'
import { NFT } from 'modules/nfts/types'
import { useOfferedNFTs } from './hooks/useOfferedNFTs'

interface PickNFTsPromptProps {
	onPick: () => void
}

const PickNFTsPrompt = ({ onPick }: PickNFTsPromptProps) => (
	<>
		<Image
			src={selectNFTsImage}
			width={92}
			height={100}
			alt=''
			className='h-[99.84px] w-[91.59px] object-contain'
		/>
		<h2 className='m-0 text-center text-xl font-semibold leading-8 text-gray1000'>
			Select at least one item
		</h2>
		<div className='mt-2.5'>
			<Button onClick={onPick} className='min-w-[140px]' variant='gradient'>
				Pick NFTs
			</Button>
		</div>
	</>
)

interface SelectedNFTsProps {
	nfts: NFT[]
	onSelectMore: () => void
}

const SelectedNFTs = ({ nfts, onSelectMore }: SelectedNFTsProps) => (
	<div className='flex w-full flex-col'>
		<div className='flex w-full items-center justify-between'>
			<h2 className='m-0 text-xl font-semibold leading-8 text-gray1000'>
				Selected NFTs
			</h2>
			<Button onClick={onSelectMore} variant='dark'>
				Select more
			</Button>
		</div>
		<div className='mt-2 grid auto-rows-max grid-cols-[repeat(auto-fit,minmax(65px,1fr))] gap-2 rounded-lg'>
			{nfts.map(nft => (
				<div
					key={getNFTKey(nft)}
					className='flex aspect-square items-center justify-center overflow-hidden rounded'
				>
					<NFTImage
						imageUrl={nft.imageUrl}
						placeholderClassName='size-[61px]'
						className='z-listing-img max-h-full max-w-full overflow-hidden rounded-lg transition-transform duration-200 hover:scale-[1.02]'
					/>
				</div>
			))}
		</div>
	</div>
)

/** NFTs of the offer, or a prompt to pick some. */
export const OfferedNFTs = () => {
	const { selectedNFTs, selectNFTs } = useOfferedNFTs()

	return (
		<div className='flex w-full flex-col items-center justify-center rounded-lg border border-dark500 bg-dark400 p-4 shadow-small'>
			{selectedNFTs.length ? (
				<SelectedNFTs nfts={selectedNFTs} onSelectMore={selectNFTs} />
			) : (
				<PickNFTsPrompt onPick={selectNFTs} />
			)}
		</div>
	)
}
