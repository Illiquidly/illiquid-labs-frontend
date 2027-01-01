import { NFTCard } from 'modules/nfts/NFTCard'
import { useSelectedNFTs } from './useSelectedNFTs'

interface Props {
	/** Lets the user pick which NFT represents the listing. */
	hasCover?: boolean
}

/** Cards of the NFTs picked in the surrounding form. */
export const SelectedNFTs = ({ hasCover = false }: Props) => {
	const selectedNFTs = useSelectedNFTs()

	return (
		<div className='flex flex-nowrap gap-2 overflow-x-auto sm:grid sm:grid-cols-3'>
			{selectedNFTs.map(({ key, nft, isCover, makeCover }) => (
				<NFTCard
					key={key}
					nft={nft}
					size='small'
					hasCoverSelector={hasCover}
					isCover={hasCover && isCover}
					onClick={hasCover ? makeCover : undefined}
				/>
			))}
		</div>
	)
}
