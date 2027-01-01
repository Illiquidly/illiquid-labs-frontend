import { Button } from 'components/ui/button/Button'
import { NFTCountChip } from './NFTCountChip'
import { SelectedNFTs } from './SelectedNFTs'
import { SelectNFTsPrompt } from './SelectNFTsPrompt'
import { StepCard } from './StepCard'
import { useSelectNFTs } from './useSelectNFTs'

interface Props {
	question: string
	/** Explains what happens with the picked NFTs. */
	description: string
	/** Label of the button that confirms the selection in the picker. */
	submitLabel: string
	hasCover?: boolean
}

/** First step of every flow: picks NFTs from the connected wallet. */
export const SelectNFTsStep = ({
	question,
	description,
	submitLabel,
	hasCover = true,
}: Props) => {
	const { selectedNFTs, selectNFTs } = useSelectNFTs(submitLabel)

	if (!selectedNFTs.length) {
		return (
			<div className='flex flex-col items-center rounded-modal border border-dark500 bg-dark300 px-7 py-8 shadow-small sm:px-14.5 sm:py-13 md:px-7 md:py-8 lg:px-21 lg:py-13'>
				<SelectNFTsPrompt question={question} onSelect={selectNFTs} />
			</div>
		)
	}

	return (
		<StepCard
			isCompact
			title={
				<>
					Selected NFTs
					<NFTCountChip count={selectedNFTs.length} />
				</>
			}
			subtitle={description}
			action={
				<Button className='mb-4 sm:self-start' variant='dark' onClick={selectNFTs}>
					Select More
				</Button>
			}
		>
			<SelectedNFTs hasCover={hasCover} />
		</StepCard>
	)
}
