import { useFormContext } from 'react-hook-form'

import { NFT } from 'modules/nfts/types'
import { ConfirmSection } from './ConfirmSection'
import { FIRST_STEP } from './constants'
import { NFTCountChip } from './NFTCountChip'
import { SelectedNFTs } from './SelectedNFTs'

interface Props {
	title: string
	hasCover?: boolean
}

export const ConfirmNFTs = ({ title, hasCover = true }: Props) => {
	const { watch } = useFormContext<{ selectedNFTs: NFT[] }>()

	return (
		<ConfirmSection
			title={
				<>
					{title}
					<NFTCountChip count={watch('selectedNFTs').length} />
				</>
			}
			editStep={FIRST_STEP}
		>
			<div className='w-full sm:pb-6'>
				<SelectedNFTs hasCover={hasCover} />
			</div>
		</ConfirmSection>
	)
}
