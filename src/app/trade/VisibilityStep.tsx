import { useFormContext } from 'react-hook-form'

import { WalletIcon } from 'assets/icons/mixed/WalletIcon'
import privateTradeImage from 'assets/images/private-trade.webp'
import publicTradeImage from 'assets/images/public-trade.webp'
import { RadioField } from 'components/form/RadioField'
import { TextField } from 'components/form/TextField'
import { StepCard } from 'modules/create-flow/StepCard'
import { VISIBILITY_TYPE } from 'modules/trades/constants'
import { TradeFormValues } from 'modules/trades/types'

const VISIBILITY_OPTIONS = [
	{
		value: VISIBILITY_TYPE.PUBLIC,
		label: 'Public',
		hint: 'All users will be able to view the listing',
		picture: {
			src: publicTradeImage,
			subtitle: 'Listing visible to all users',
		},
	},
	{
		value: VISIBILITY_TYPE.PRIVATE,
		label: 'Private',
		hint: "Share with a specific peer's wallet address",
		picture: {
			src: privateTradeImage,
			subtitle: 'Trade privately, whitelist a wallet',
		},
	},
]

const PublicNotice = () => (
	<div className='mt-6 rounded-lg bg-dark100 px-10 py-3 text-center font-heebo text-base font-medium leading-6 text-gray800 sm:bg-dark400 md:px-3 md:py-6'>
		Whoohoo! This listing will be available for everyone :)
	</div>
)

const PeerWalletField = () => (
	<div className='pt-6'>
		<TextField
			name='walletAddress'
			label='Enter a peer wallet address'
			iconLeft={<WalletIcon />}
			placeholder='Enter a wallet address'
		/>
	</div>
)

export const VisibilityStep = () => {
	const {
		watch,
		formState: { isValid },
	} = useFormContext<TradeFormValues>()
	const visibilityType = watch('visibilityType')

	return (
		<StepCard
			isCompact
			title="What's the listing's visibility?"
			subtitle="Define if you'd like this to be available to the public or just for a specific user"
			isNextDisabled={!visibilityType || !isValid}
		>
			<RadioField name='visibilityType' options={VISIBILITY_OPTIONS} />

			{visibilityType === VISIBILITY_TYPE.PUBLIC && <PublicNotice />}
			{visibilityType === VISIBILITY_TYPE.PRIVATE && <PeerWalletField />}
		</StepCard>
	)
}
