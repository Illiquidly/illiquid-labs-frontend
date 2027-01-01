import * as yup from 'yup'

import { numberField } from 'utils/validation/numberField'

export const RafflesSelectNFTStepSchema = yup.object().shape({
	selectedNFTs: yup
		.array()
		.of(yup.object())
		.test('isSelectedNFTValid', value => (value ?? [])?.length > 0),
})

export const RaffleDetailsStepSchema = yup.object().shape({
	// The date picker reports a date before tomorrow as missing.
	endDate: yup.date().required('End date must be tomorrow or later'),
	endTime: yup.date().required('End time is required'),
	ticketPriceCurrency: yup.string(),
	ticketPrice: numberField('Token amount must be a number').positive(
		'Token amount must be a positive number',
	),
	ticketSupply: numberField('Ticket supply must be a number')
		.integer('Ticket supply must be an integer')
		.positive('Ticket supply must be a positive number'),
})

export const RaffleBuyTicketSchema = yup.object().shape({
	ticketNumber: numberField('Ticket number must be a number').positive(
		'Ticket number must be a positive number',
	),
})
