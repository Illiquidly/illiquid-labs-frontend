import { Raffle } from 'modules/raffles/api/rafflesService'
import { getRaffleSummary } from 'modules/raffles/raffleSummary'
import { formatDate } from 'utils/js/formatDate'
import { fromNow } from 'utils/js/fromNow'
import { pluralize } from 'utils/js/pluralize'

const COST_DECIMALS = 3

const formatDay = (date?: string | Date) =>
	`${formatDate(date, 'MMMM Do YYYY')} (${fromNow(date)})`

/** Labelled rows that summarize a ticket purchase. */
export const getTicketPurchaseDetails = (
	raffle: Raffle,
	ticketCount: number,
) => {
	const { ticketPrice, ticketCurrency, endDate } = getRaffleSummary(raffle)
	const { raffleOptions } = raffle.raffleInfo
	const totalCost = (ticketPrice * ticketCount).toFixed(COST_DECIMALS)

	return [
		{
			label: 'Raffle Started',
			value: formatDay(raffleOptions?.raffleStartDate),
		},
		{ label: 'Ticket End in', value: formatDay(endDate) },
		{ label: 'Amount of Tickets', value: pluralize(ticketCount, 'Ticket') },
		{ label: 'Ticket Cost', value: `${ticketPrice} ${ticketCurrency}` },
		{ label: 'Total Cost', value: `${totalCost} ${ticketCurrency}` },
	]
}
