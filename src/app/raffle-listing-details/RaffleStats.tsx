import { LunaIcon } from 'assets/icons/mixed/LunaIcon'
import { RelativeTime } from 'components/ui/RelativeTime'
import { useIsHydrated } from 'hooks/react/useIsHydrated'
import { ListingStats } from 'modules/listings/details/ListingStats'
import { Raffle } from 'modules/raffles/api/rafflesService'
import { formatTicketsRemaining } from 'modules/raffles/formatTicketsRemaining'
import { getRaffleSummary } from 'modules/raffles/raffleSummary'
import { useAddress } from 'modules/wallet/useAddress'
import { DateInput } from 'utils/js/date'
import { formatDate } from 'utils/js/formatDate'
import { getWinningOdds } from './utils/getWinningOdds'

const DECIMALS = 2

interface LocalDateTimeProps {
	date: DateInput
}

/** Date and time in the viewer's time zone, which the server doesn't know. */
const LocalDateTime = ({ date }: LocalDateTimeProps) => {
	const isHydrated = useIsHydrated()

	if (!isHydrated) {
		// Keeps the line height, so nothing shifts once the date appears.
		return <span className='invisible'>{'\u00A0'}</span>
	}

	return <>{formatDate(date, 'L LT')}</>
}

interface Props {
	raffle: Raffle
}

export const RaffleStats = ({ raffle }: Props) => {
	const myAddress = useAddress()
	const { raffleStartDate, maxParticipantNumber } =
		raffle.raffleInfo.raffleOptions ?? {}
	const { ticketPrice, ticketCurrency, ticketsRemaining, volume, endDate } =
		getRaffleSummary(raffle)

	const stats = [
		{
			label: 'Raffle Start Date',
			value: <LocalDateTime date={raffleStartDate} />,
			description: <RelativeTime date={raffleStartDate} />,
		},
		{
			label: 'Raffle End Date',
			value: <LocalDateTime date={endDate} />,
			description: <RelativeTime date={endDate} />,
		},
		{
			label: 'Ticket cost',
			value: `${ticketPrice} ${ticketCurrency}`,
			icon: <LunaIcon />,
		},
		{
			label: 'Tickets Remaining',
			value: formatTicketsRemaining(ticketsRemaining, maxParticipantNumber),
		},
		{
			label: 'Volume',
			value: `${volume.toFixed(DECIMALS)} ${ticketCurrency}`,
		},
		{
			label: 'Winning Odds',
			value: `${getWinningOdds(raffle, myAddress).toFixed(DECIMALS)} %`,
		},
	]

	return <ListingStats stats={stats} />
}
