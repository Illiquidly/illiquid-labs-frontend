import airdropFolderImage from 'assets/images/airdrop-folder.webp'
import selectNFTsImage from 'assets/images/select-nfts.webp'
import { RadioField } from 'components/form/RadioField'
import { Button } from 'components/ui/button/Button'
import { SelectedNFTs } from 'modules/create-flow/SelectedNFTs'
import { SelectNFTsPrompt } from 'modules/create-flow/SelectNFTsPrompt'
import { StepCard } from 'modules/create-flow/StepCard'
import { useSelectNFTs } from 'modules/create-flow/useSelectNFTs'
import { AIRDROP_TYPE } from 'modules/transfers/sendTypes'
import { AirdropFileUpload } from './AirdropFileUpload'
import { SELECT_LABEL, SELECT_QUESTION } from './constants'
import { useAirdropStep } from './hooks/useAirdropStep'

const AIRDROP_OPTIONS = [
	{
		value: AIRDROP_TYPE.CSV,
		label: 'Upload a CSV file',
		picture: { src: airdropFolderImage },
	},
	{
		value: AIRDROP_TYPE.PARTICIPANTS,
		label: 'Choose NFT’s and recipients',
		picture: { src: selectNFTsImage },
	},
]

const WalletNFTs = () => {
	const { selectedNFTs, selectNFTs } = useSelectNFTs(SELECT_LABEL)

	if (!selectedNFTs.length) {
		return (
			<div className='mb-6 flex flex-col items-center'>
				<SelectNFTsPrompt question={SELECT_QUESTION} onSelect={selectNFTs} />
			</div>
		)
	}

	return (
		<>
			<Button className='mb-4 self-end' variant='dark' onClick={selectNFTs}>
				Select More
			</Button>
			<SelectedNFTs />
		</>
	)
}

/** First step of an airdrop: an uploaded file, or NFTs picked from the wallet. */
export const AirdropStep = () => {
	const { airdropType, title, subtitle, isNextDisabled } = useAirdropStep()

	return (
		<StepCard
			isCompact
			title={title}
			subtitle={subtitle}
			isNextDisabled={isNextDisabled}
		>
			{!airdropType && <RadioField name='airdropType' options={AIRDROP_OPTIONS} />}
			{airdropType === AIRDROP_TYPE.CSV && <AirdropFileUpload />}
			{airdropType === AIRDROP_TYPE.PARTICIPANTS && <WalletNFTs />}
		</StepCard>
	)
}
