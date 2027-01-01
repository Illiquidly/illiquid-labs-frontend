import Image from 'next/image'

import ticketImage from 'assets/images/ticket.webp'
import { ConfirmModal } from 'components/dialogs/lazyModals'
import { ModalHeading } from 'components/dialogs/ModalHeading'
import { openFormModal } from 'components/dialogs/openFormModal'
import { openModal } from 'components/dialogs/openModal'
import { TextField } from 'components/form/TextField'
import { Raffle } from 'modules/raffles/api/rafflesService'
import { RaffleBuyTicketSchema } from 'modules/raffles/raffleSchema'
import { getTicketPurchaseDetails } from './getTicketPurchaseDetails'

const TicketHeading = () => (
	<div className='mb-3 flex items-center gap-2'>
		<Image
			src={ticketImage}
			width={56}
			height={57}
			alt=''
			className='h-[57px] w-[56px] object-contain'
		/>
		<ModalHeading
			title='Selecting amount of tickets'
			details='Feel free to add amount of tickets you want'
		/>
	</div>
)

interface PurchaseDetailsProps {
	raffle: Raffle
	ticketCount: number
}

const PurchaseDetails = ({ raffle, ticketCount }: PurchaseDetailsProps) => (
	<div className='flex flex-col gap-3'>
		{getTicketPurchaseDetails(raffle, ticketCount).map(({ label, value }) => (
			<div
				key={label}
				className='flex justify-between rounded-lg bg-dark300 px-5 py-2.5 text-base leading-6 shadow-small'
			>
				<div className='font-medium text-gray600'>{label}</div>
				<div className='font-semibold text-gray1000'>{value}</div>
			</div>
		))}
	</div>
)

/**
 * Asks how many tickets to buy and shows what they cost. Resolves with the number.
 * Import this file lazily: viewing a raffle doesn't need the form.
 */
export const openBuyTicketsDialog = async (raffle: Raffle) => {
	const { ticketNumber } = await openFormModal({
		title: '',
		label: 'Buy tickets',
		schema: RaffleBuyTicketSchema,
		defaultValues: { ticketNumber: '' },
		children: (
			<>
				<TicketHeading />
				<TextField
					name='ticketNumber'
					label='Amount of tickets'
					placeholder='Enter amount'
				/>
			</>
		),
		submitLabel: 'Preview Purchase',
		disableUntilValid: true,
	})
	const ticketCount = Number(ticketNumber)

	await openModal(ConfirmModal, {
		title: 'Raffle Preview',
		children: <PurchaseDetails raffle={raffle} ticketCount={ticketCount} />,
		submitLabel: 'Buy Ticket',
	})

	return ticketCount
}
