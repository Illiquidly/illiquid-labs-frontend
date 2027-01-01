import { useFormContext } from 'react-hook-form'

import openToOffersImage from 'assets/images/open-to-offers.webp'
import specifiedCollectionImage from 'assets/images/specified-collection.webp'
import { RadioField } from 'components/form/RadioField'
import { TextAreaField } from 'components/form/TextAreaField'
import { TokenField } from 'components/form/TokenField'
import { CollectionsField } from 'modules/collections/CollectionsField'
import { LOOKING_FOR_TYPE } from './constants'

const LOOKING_FOR_OPTIONS = [
	{
		value: LOOKING_FOR_TYPE.SPECIFIC,
		label: 'Specify collections & tokens',
		picture: { src: specifiedCollectionImage },
	},
	{
		value: LOOKING_FOR_TYPE.ANY,
		label: 'Open to any offers',
		picture: { src: openToOffersImage },
	},
]

interface SpecificWishFieldsProps {
	tokenName: string
}

const SpecificWishFields = ({ tokenName }: SpecificWishFieldsProps) => (
	<div className='flex flex-col gap-2 pt-6'>
		<CollectionsField
			name='collections'
			label="Collections I'm interested in"
			placeholder='Search collections...'
		/>
		<TokenField
			name='tokenAmount'
			label="Tokens I'm interested in"
			placeholder={`Enter amount for ${tokenName}`}
			tokenName={tokenName}
		/>
	</div>
)

/** What the owner wants in return. Used when creating and editing a trade. */
export const TradeWishFields = () => {
	const { watch } = useFormContext()
	const [lookingForType, tokenName] = watch(['lookingForType', 'tokenName'])

	return (
		<>
			<RadioField name='lookingForType' options={LOOKING_FOR_OPTIONS} />

			{lookingForType === LOOKING_FOR_TYPE.SPECIFIC && (
				<SpecificWishFields tokenName={tokenName} />
			)}

			{lookingForType && (
				<div className={lookingForType === LOOKING_FOR_TYPE.ANY ? 'pt-6' : ''}>
					<TextAreaField
						name='comment'
						label='Write a comment'
						placeholder='Enter text'
					/>
				</div>
			)}
		</>
	)
}
