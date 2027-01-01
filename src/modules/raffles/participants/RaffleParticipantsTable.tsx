import { ConfettiIcon } from 'assets/icons/mixed/ConfettiIcon'
import { Button } from 'components/ui/button/Button'
import { RelativeTime } from 'components/ui/RelativeTime'
import { UsersTable } from 'modules/offers/UsersTable'
import { Raffle } from 'modules/raffles/api/rafflesService'
import { useAddress } from 'modules/wallet/useAddress'
import { sortParticipants } from './sortParticipants'

/** Looks like a button, but isn't clickable. */
const WinnerBadge = () => (
	<Button className='pointer-events-none'>
		<div className='mr-2.5 flex'>
			<ConfettiIcon />
		</div>
		Raffle Winner!
	</Button>
)

interface Props {
	raffle: Raffle
	/** Squares off the top corners, for a table directly below a card. */
	isAttachedToCard?: boolean
}

/** Ticket buyers of a raffle: the winner first, then the viewer, then by tickets bought. */
export const RaffleParticipantsTable = ({
	raffle,
	isAttachedToCard,
}: Props) => {
	const myAddress = useAddress()
	const { winner } = raffle.raffleInfo

	return (
		<UsersTable
			isAttachedToCard={isAttachedToCard}
			rows={sortParticipants(raffle, myAddress)}
			getAddress={({ user }) => user}
			columns={[
				{ title: 'Tickets', render: ({ ticketNumber }) => ticketNumber },
				{
					title: 'Date',
					render: ({ updatedAt }) => (
						<div className='min-w-[160px]'>
							<RelativeTime date={updatedAt} />
						</div>
					),
				},
				{
					title: '',
					render: ({ user }) => (
						<div className='flex min-w-[160px] justify-end gap-3'>
							{user === winner && <WinnerBadge />}
						</div>
					),
				},
			]}
		/>
	)
}
