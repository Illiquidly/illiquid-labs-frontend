import { useFormContext } from 'react-hook-form'

import { DateTimeField } from 'components/form/DateTimeField'
import { TextAreaField } from 'components/form/TextAreaField'
import { TextField } from 'components/form/TextField'
import { TokenField } from 'components/form/TokenField'
import { addDays, startOfDay } from 'utils/js/date'

/** End date and tickets of a raffle. Used when creating and editing a raffle. */
export const RaffleTermsFields = () => {
	const { getValues } = useFormContext()
	const currency = getValues('ticketPriceCurrency')

	return (
		<>
			<div className='flex flex-col sm:flex-row sm:gap-4'>
				<DateTimeField
					name='endDate'
					mode='date'
					label='End date'
					minDate={startOfDay(addDays(new Date(), 1))}
				/>
				<DateTimeField
					name='endTime'
					mode='time'
					label='End time'
					help='Time in local timezone'
				/>
			</div>
			<div className='flex flex-col sm:flex-row sm:gap-4'>
				<TextField
					name='ticketSupply'
					label='Ticket supply'
					placeholder='Enter ticket'
				/>
				<TokenField
					name='ticketPrice'
					label='Ticket price'
					placeholder={`Enter amount of ${currency} per ticket`}
					tokenName={currency}
				/>
			</div>
			<TextAreaField name='comment' label='Write a comment' />
		</>
	)
}
