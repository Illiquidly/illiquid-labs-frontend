import { LunaIcon } from 'assets/icons/mixed/LunaIcon'
import { RelativeTime } from 'components/ui/RelativeTime'
import { getRaffleUrl } from 'constants/routes'
import { ListingAttributes } from 'modules/listings/card/ListingAttributes'
import { getRaffleListing } from 'modules/listings/details/listing'
import { Raffle } from 'modules/raffles/api/rafflesService'
import { formatTicketsRemaining } from 'modules/raffles/formatTicketsRemaining'
import { RaffleParticipantsTable } from 'modules/raffles/participants/RaffleParticipantsTable'
import { RAFFLE_BADGE_BY_STATE } from 'modules/raffles/raffleListingStates'
import { getRaffleSummary } from 'modules/raffles/raffleSummary'
import { isAfter } from 'utils/js/date'
import { ATTRIBUTES_CLASS } from './constants'
import { OfferCard } from './OfferCard'

interface Props {
	listing: Raffle
}

export const RaffleOfferCard = ({ listing: raffle }: Props) => {
	const { raffleId, raffleInfo } = raffle
	const { ticketPrice, ticketCurrency, ticketsRemaining, endDate } =
		getRaffleSummary(raffle)
	const hasEnded = isAfter(new Date(), endDate)

	return (
		<OfferCard
			href={getRaffleUrl(raffleId)}
			listing={getRaffleListing(raffle)}
			stateBadge={RAFFLE_BADGE_BY_STATE[raffleInfo.state]}
			showLabel='View Participants'
			hideLabel='Hide Participants'
			table={<RaffleParticipantsTable isAttachedToCard raffle={raffle} />}
		>
			<ListingAttributes
				className={ATTRIBUTES_CLASS}
				rows={[
					[
						{
							label: 'Price/Ticket',
							value: `${ticketPrice} ${ticketCurrency}`,
							icon: <LunaIcon />,
						},
						{
							label: 'Remaining',
							value: formatTicketsRemaining(
								ticketsRemaining,
								raffleInfo.raffleOptions?.maxParticipantNumber,
							),
						},
					],
					[
						{
							label: hasEnded ? 'Ended' : 'Ends in',
							value: <RelativeTime date={endDate} />,
						},
					],
				]}
			/>
		</OfferCard>
	)
}
