import * as yup from 'yup'

export const RafflesSelectNFTStepSchema = yup.object().shape({
	selectedNFTs: yup
		.array()
		.of(yup.object())
		.test('isSelectedNFTValid', value => (value ?? [])?.length > 0),
})

export const RaffleDetailsStepSchema = yup.object().shape({
	endDate: yup.date().required(),
	endTime: yup.date().required(),
	ticketPriceCurrency: yup.string(),
	ticketPrice: yup
		.number()
		.transform((value: string, originalValue: string) =>
			originalValue.trim() === '' ? null : value,
		)
		.typeError('Token amount must be a number')
		.positive('Token amount must be a positive number'),
	ticketSupply: yup
		.number()
		.integer('Ticket supply must be an integer')
		.transform((value: string, originalValue: string) =>
			originalValue.trim() === '' ? null : value,
		)
		.typeError('Ticket supply must be a number')
		.positive('Ticket supply must be a positive number'),
})

export const RaffleBuyTicketSchema = yup.object().shape({
	ticketNumber: yup
		.number()
		.transform((value: string, originalValue: string) =>
			originalValue.trim() === '' ? null : value,
		)
		.typeError('Ticket number must be a number')
		.positive('raffle-form-steps-ticket-number-must-be-positive'),
})
