import { ModalCloseIcon } from 'assets/icons/modal/ModalCloseIcon'
import { FallbackImage } from 'components/ui/FallbackImage'
import { getNFTKey } from 'modules/listings/assets'
import { NFT } from './types'

interface SelectedNFTProps {
	nft: NFT
	onRemove: () => void
}

const SelectedNFT = ({ nft, onRemove }: SelectedNFTProps) => (
	<div className='bg-[#15203e] border-2 border-success100 rounded-md h-[60px] w-[60px] relative overflow-hidden'>
		<div className='absolute inset-0 flex justify-end'>
			<button
				type='button'
				aria-label={`Remove ${nft.name ?? 'NFT'}`}
				onClick={onRemove}
			>
				<ModalCloseIcon fill='#395E71' width='24px' height='24px' />
			</button>
		</div>
		<FallbackImage width='100%' height='100%' src={nft.imageUrl} />
	</div>
)

interface Props {
	items: NFT[]
	onRemove: (nft: NFT) => void
}

/** Tray with the NFTs picked so far, each with a button to remove it. */
export const SelectCard = ({ items, onRemove }: Props) => (
	<div className='flex flex-1 gap-0.5 bg-dark500 shadow-[0px_4px_16px_rgba(0,0,0,0.25)] rounded-button overflow-hidden'>
		<div className='p-3 flex-1 grid grid-cols-[repeat(auto-fill,60px)] grid-rows-[repeat(auto-fill,60px)] gap-x-2 gap-y-2 overflow-auto'>
			{items.map(nft => (
				<SelectedNFT
					key={getNFTKey(nft)}
					nft={nft}
					onRemove={() => onRemove(nft)}
				/>
			))}
		</div>
	</div>
)
