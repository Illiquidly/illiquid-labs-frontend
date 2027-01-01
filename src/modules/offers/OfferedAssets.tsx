import { HumanCoin } from 'modules/blockchain/assetTypes'
import { getNFTKey } from 'modules/listings/assets'
import { NFTImage } from 'modules/nfts/NFTImage'
import { NFT } from 'modules/nfts/types'
import { CoinAmount } from './CoinAmount'

interface Props {
	nfts: NFT[]
	coins?: HumanCoin[]
}

/** NFTs and coins that one side of an offer gives. */
export const OfferedAssets = ({ nfts, coins = [] }: Props) => (
	<>
		<div className='mt-2 grid auto-rows-max grid-cols-[repeat(auto-fit,minmax(65px,1fr))] gap-2 rounded-lg bg-dark100 p-2'>
			{nfts.map(nft => (
				<div
					key={getNFTKey(nft)}
					className='flex aspect-square items-center justify-center overflow-hidden rounded'
				>
					<NFTImage
						imageUrl={nft.imageUrl}
						placeholderClassName='size-[61px]'
						className='z-listing-img max-h-full max-w-full overflow-hidden'
					/>
				</div>
			))}
		</div>
		{coins.map(({ amount, currency }) => (
			<CoinAmount key={currency} amount={amount} currency={currency} />
		))}
	</>
)
