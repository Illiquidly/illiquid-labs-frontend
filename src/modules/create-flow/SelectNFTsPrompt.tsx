import Image from 'next/image'

import selectNFTsImage from 'assets/images/select-nfts.webp'
import { Button } from 'components/ui/button/Button'

interface Props {
	question: string
	onSelect: () => void
}

/** Shown until the first NFT is picked. */
export const SelectNFTsPrompt = ({ question, onSelect }: Props) => (
	<>
		<Image
			src={selectNFTsImage}
			width={175}
			height={189}
			alt=''
			className='mb-3 h-[189px] w-[175px] object-contain'
		/>
		<h2 className='m-0 pb-1 text-center text-xl font-semibold leading-8 text-natural50'>
			{question}
		</h2>
		<p className='m-0 mb-4 text-center text-sm leading-5 text-gray700'>
			Add them here by clicking below
		</p>
		<Button
			fullWidth
			variant='gradient'
			className='min-w-[140px] font-medium text-gray900'
			onClick={onSelect}
		>
			Select NFTs
		</Button>
	</>
)
