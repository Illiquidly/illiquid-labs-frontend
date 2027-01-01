import { useFormContext } from 'react-hook-form'

import { TextAreaField } from 'components/form/TextAreaField'
import { TextField } from 'components/form/TextField'
import { StepCard } from 'modules/create-flow/StepCard'
import { getNFTKey } from 'modules/listings/assets'
import { NFTImage } from 'modules/nfts/NFTImage'
import { AIRDROP_TYPE } from 'modules/transfers/sendTypes'
import { SEND_DETAILS_COPY } from './constants'
import { AirdropNFT, SendFormValues } from './types'

const RECIPIENTS_COPY = {
	title:
		'Enter the receiving address of the wallets who should receive each NFT.',
	subtitle: 'Fill out the address information below.',
}

interface RecipientFieldProps {
	/** Name of the recipient in the surrounding form. */
	name: string
	imageUrl: AirdropNFT['imageUrl']
}

const RecipientField = ({ name, imageUrl }: RecipientFieldProps) => (
	<div className='flex items-center gap-6'>
		<div className='flex h-[90px] w-[90px] items-center justify-center overflow-hidden rounded-lg bg-neutral900'>
			<NFTImage
				imageUrl={imageUrl}
				placeholderClassName='size-[80px]'
				className='z-listing-img max-h-full max-w-full overflow-hidden'
			/>
		</div>
		<div className='flex flex-1 pt-6.5'>
			<TextField name={name} placeholder='Enter recipient address' />
		</div>
	</div>
)

interface RecipientFieldsProps {
	nfts: AirdropNFT[]
}

const RecipientFields = ({ nfts }: RecipientFieldsProps) => (
	<div className='mb-6 mt-3 flex flex-col gap-4'>
		<div className='flex gap-6 text-sm font-semibold leading-[17px]'>
			<div className='w-[90px]'>NFT</div>
			<div>Receiving Wallet</div>
		</div>
		{nfts.map((nft, index) => (
			<RecipientField
				key={getNFTKey(nft)}
				name={`selectedNFTs.${index}.recipient`}
				imageUrl={nft.imageUrl}
			/>
		))}
	</div>
)

/** Second step of an airdrop. A CSV file already has the recipients, so it only asks for a comment. */
export const AirdropRecipientsStep = () => {
	const {
		watch,
		formState: { isValid },
	} = useFormContext<SendFormValues>()
	const [airdropType, selectedNFTs] = watch(['airdropType', 'selectedNFTs'])
	const hasRecipientFields = airdropType === AIRDROP_TYPE.PARTICIPANTS
	const { title, subtitle } = hasRecipientFields
		? RECIPIENTS_COPY
		: SEND_DETAILS_COPY

	return (
		<StepCard
			isCompact
			title={title}
			subtitle={subtitle}
			isNextDisabled={!isValid}
		>
			{hasRecipientFields && <RecipientFields nfts={selectedNFTs} />}
			<TextAreaField name='memo' label='Write a comment' />
		</StepCard>
	)
}
