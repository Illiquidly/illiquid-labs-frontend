import { DEFAULT_TOKEN_NAME } from 'constants/core'
import { SelectNFTsStep } from 'modules/create-flow/SelectNFTsStep'
import { Flow } from 'modules/create-flow/types'
import {
	RaffleDetailsStepSchema,
	RafflesSelectNFTStepSchema,
} from 'modules/raffles/raffleSchema'
import { RaffleFormValues } from 'modules/raffles/types'
import { ConfirmRaffleStep } from './ConfirmRaffleStep'
import { RaffleDetailsStep } from './RaffleDetailsStep'

export const RAFFLE_FLOW: Flow<RaffleFormValues> = {
	title: 'Raffle NFTs',
	steps: [
		{
			label: 'Select NFTs',
			schema: RafflesSelectNFTStepSchema,
			render: () => (
				<SelectNFTsStep
					question='Which NFTs are you looking to raffle'
					description='These items will be included in the raffle listing'
					submitLabel='Add NFTs to Raffle'
				/>
			),
		},
		{
			label: 'Raffle Details',
			schema: RaffleDetailsStepSchema,
			render: () => <RaffleDetailsStep />,
		},
		{ label: 'Confirm Raffle', render: () => <ConfirmRaffleStep /> },
	],
	defaultValues: {
		selectedNFTs: [],
		ticketPriceCurrency: DEFAULT_TOKEN_NAME,
	},
	success: {
		message: 'Your Raffle has been successfully created!',
		restartLabel: 'Create Another',
		listing: {
			label: 'Your Raffle URL',
			shareText: 'Checkout my raffle on Illiquid Labs',
		},
	},
}
