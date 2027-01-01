import { LunaIcon } from 'assets/icons/mixed/LunaIcon'
import { RelativeTime } from 'components/ui/RelativeTime'
import { getRaffleUrl } from 'constants/routes'
import { ListingAttributes } from 'modules/listings/card/ListingAttributes'
import { ListingCard } from 'modules/listings/card/ListingCard'
import { getRaffleListing } from 'modules/listings/details/listing'
import { ListingCardProps } from 'modules/listings/types'
import { isAfter } from 'utils/js/date'
import { Raffle } from './api/rafflesService'
import { formatTicketsRemaining } from './formatTicketsRemaining'
import { RAFFLE_BADGE_BY_STATE } from './raffleListingStates'
import { getRaffleSummary } from './raffleSummary'
import { RaffleWinner } from './RaffleWinner'

/** Dashed tear line with a notch on each side, so the card reads as a ticket. */
const TicketDivider = () => (
	<div className='relative mt-2 flex flex-col px-3'>
		<div className='h-[0.8px] w-full bg-[rgba(57,94,113,0.2)]' />
		<div className='absolute -left-[14px] -bottom-[11.39px] h-[22.78px] w-[12.39px] rounded-r-[22.78px] border-[1.5px] border-l-0 border-dark500 bg-dark100' />
		<div className='absolute -right-[14px] -bottom-[11.39px] h-[22.78px] w-[12.39px] rounded-l-[22.78px] border-[1.5px] border-r-0 border-dark500 bg-dark100' />
	</div>
)

interface TicketSaleProps {
	raffle: Raffle
	isCompact: boolean
}

/** Price, tickets left, end and volume of a raffle that has no winner yet. */
const TicketSale = ({ raffle, isCompact }: TicketSaleProps) => {
	const { ticketPrice, ticketCurrency, ticketsRemaining, volume, endDate } =
		getRaffleSummary(raffle)
	const hasEnded = isAfter(new Date(), endDate)

	return (
		<ListingAttributes
			className='h-[130px]'
			isCompact={isCompact}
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
							raffle.raffleInfo.raffleOptions?.maxParticipantNumber,
						),
						isLabelAtEnd: true,
					},
				],
				[
					{
						label: hasEnded ? 'Ended' : 'Ends in',
						value: <RelativeTime date={endDate} />,
					},
					{
						label: 'Volume',
						value: `${volume.toFixed(2)} ${ticketCurrency}`,
						isLabelAtEnd: true,
					},
				],
			]}
		/>
	)
}

export const RaffleCard = ({
	listing: raffle,
	isCompact,
	isPriority,
}: ListingCardProps<Raffle>) => {
	const { raffleId, raffleInfo } = raffle
	const { winner, state } = raffleInfo

	return (
		<ListingCard
			listing={getRaffleListing(raffle)}
			href={getRaffleUrl(raffleId)}
			isPriority={isPriority}
			stateBadge={RAFFLE_BADGE_BY_STATE[state]}
			divider={<TicketDivider />}
			footer={winner && <RaffleWinner address={winner} />}
		>
			{!winner && <TicketSale raffle={raffle} isCompact={isCompact} />}
		</ListingCard>
	)
}
