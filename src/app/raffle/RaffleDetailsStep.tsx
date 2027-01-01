import { useFormState } from 'react-hook-form'

import { Accordion } from 'components/ui/Accordion'
import { StepCard } from 'modules/create-flow/StepCard'
import { RaffleTermsFields } from 'modules/raffles/RaffleTermsFields'

const TERMS = [
	'When a raffle is created, the NFT you have chosen will be transferred from your wallet into an escrow contract.',
	'Raffles will proceed regardless if all tickets are sold or not.',
	'The raffle should run for a minimum of 12 hours.',
	'There is a 5% commission fee from the ticket sales.',
	'There is an additional 1% commission fee that will be distributed to raffle randomness providers.',
	"Your NFT will be returned if there's no ticket sales.",
	'Raffles CANNOT be edited or cancelled once a ticket is sold.',
	'We do not take responsibility for promoting or marketing the raffles.',
]

const TermsAndConditions = () => (
	<Accordion variant='card' title='Terms & Conditions'>
		<ol className='m-0 flex flex-col gap-2 pl-5 pr-11 font-heebo text-sm leading-5 sm:gap-2.5 sm:pr-16 sm:font-body sm:text-base sm:font-medium sm:leading-7'>
			{TERMS.map(term => (
				<li key={term}>{term}</li>
			))}
		</ol>
	</Accordion>
)

export const RaffleDetailsStep = () => {
	const { isValid } = useFormState()

	return (
		<StepCard
			title='These items will be included in the raffle.'
			subtitle='Define the details of your raffle'
			isNextDisabled={!isValid}
		>
			<div className='pt-2'>
				<RaffleTermsFields />
			</div>
			<TermsAndConditions />
		</StepCard>
	)
}
