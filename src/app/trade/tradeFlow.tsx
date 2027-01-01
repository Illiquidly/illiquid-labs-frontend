import { useFormContext } from 'react-hook-form'

import { DEFAULT_TOKEN_NAME } from 'constants/core'
import { SelectNFTStepSchema } from 'modules/create-flow/selectNFTsSchema'
import { SelectNFTsStep } from 'modules/create-flow/SelectNFTsStep'
import { StepCard } from 'modules/create-flow/StepCard'
import { Flow } from 'modules/create-flow/types'
import {
	ChooseVisibilityStepSchema,
	TradeDetailsStepSchema,
} from 'modules/trades/tradeSchema'
import { TradeWishFields } from 'modules/trades/TradeWishFields'
import { TradeFormValues } from 'modules/trades/types'
import { ConfirmTradeStep } from './ConfirmTradeStep'
import { VisibilityStep } from './VisibilityStep'

const TradeDetailsStep = () => {
	const {
		watch,
		formState: { isValid },
	} = useFormContext<TradeFormValues>()
	const lookingForType = watch('lookingForType')

	return (
		<StepCard
			title='What are you looking for?'
			subtitle={
				lookingForType
					? "Select the collections or coins you'd like to receive in an offer"
					: "Define if you'd like any specific items or if you are open to any offers"
			}
			isNextDisabled={!lookingForType || !isValid}
		>
			<TradeWishFields />
		</StepCard>
	)
}

export const TRADE_FLOW: Flow<TradeFormValues> = {
	title: 'Trade NFTs',
	steps: [
		{
			label: 'Select NFTs',
			schema: SelectNFTStepSchema,
			render: () => (
				<SelectNFTsStep
					question='Which NFTs are you looking to trade'
					description='These items will be included in the trade listing'
					submitLabel='Add NFTs to Trade'
				/>
			),
		},
		{
			label: 'Trade Details',
			schema: TradeDetailsStepSchema,
			render: () => <TradeDetailsStep />,
		},
		{
			label: 'Choose Visibility',
			schema: ChooseVisibilityStepSchema,
			render: () => <VisibilityStep />,
		},
		{ label: 'Confirm Listing', render: () => <ConfirmTradeStep /> },
	],
	defaultValues: {
		selectedNFTs: [],
		collections: [],
		tokenName: DEFAULT_TOKEN_NAME,
	},
	success: {
		message:
			'Your listing has been successfully created! Check the activity feed on "My Dashboard" for incoming offers',
		restartLabel: 'Create Another',
		listing: {
			label: 'Your Listing URL',
			shareText: 'Checkout my trade on Illiquid Labs',
		},
	},
}
