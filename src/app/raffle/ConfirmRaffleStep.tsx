import { useFormContext } from 'react-hook-form'

import { TicketOutlineIcon } from 'assets/icons/20ptOutline/TicketOutlineIcon'
import { LunaIcon } from 'assets/icons/mixed/LunaIcon'
import { ConfirmComment } from 'modules/create-flow/ConfirmComment'
import { ConfirmNFTs } from 'modules/create-flow/ConfirmNFTs'
import { ConfirmValues } from 'modules/create-flow/ConfirmValues'
import { CONFIRM_SUBTITLE, DETAILS_STEP } from 'modules/create-flow/constants'
import { StepCard } from 'modules/create-flow/StepCard'
import { RaffleFormValues } from 'modules/raffles/types'
import { combineDateAndTime } from 'utils/js/date'

export const ConfirmRaffleStep = () => {
	const { getValues } = useFormContext<RaffleFormValues>()
	const {
		endDate,
		endTime,
		ticketSupply,
		ticketPrice,
		ticketPriceCurrency,
		comment,
	} = getValues()

	const details = [
		{
			title: 'Raffle end date and end time',
			label: combineDateAndTime(endDate, endTime).toLocaleString(),
		},
		{
			title: 'Ticket supply',
			label: ticketSupply,
			icon: <TicketOutlineIcon />,
		},
		{
			title: 'Ticket price',
			label: `${ticketPrice} ${ticketPriceCurrency}`,
			icon: <LunaIcon />,
		},
	]

	return (
		<StepCard title='Confirm Raffle' subtitle={CONFIRM_SUBTITLE}>
			<ConfirmNFTs title='What you’re raffling' />
			{details.map(({ title, label, icon }) => (
				<ConfirmValues
					key={title}
					title={title}
					editStep={DETAILS_STEP}
					values={[{ label, icon }]}
				/>
			))}
			<ConfirmComment comment={comment} />
		</StepCard>
	)
}
