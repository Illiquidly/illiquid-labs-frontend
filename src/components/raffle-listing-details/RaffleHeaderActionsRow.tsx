import React from 'react'

import { IconButton } from 'components/listing-details'
import { XShareButton } from 'react-share'
import {
	DeleteOutlineIcon,
	PenOutlineIcon,
	ShareOutlineIcon,
	ArrowLeftIcon,
} from 'assets/icons/mixed'

import { useRouter } from 'next/router'
import useAddress from 'hooks/useAddress'
import { Raffle, RAFFLE_STATE } from 'services/api/rafflesService'
import { asyncAction } from 'utils/js/asyncAction'
import NiceModal from '@ebay/nice-modal-react'
import { TxBroadcastingModal } from 'components/shared'
import { RafflesContract } from 'services/blockchain'
import { useQueryClient } from '@tanstack/react-query'
import { RAFFLE } from 'constants/useQueryKeys'
import { Button } from 'components/ui'
import * as ROUTES from 'constants/routes'
import RemoveModal, {
	RemoveModalProps,
} from './modals/remove-modal/RemoveModal'
import RemoveSuccessModal from './modals/remove-success-modal/RemoveSuccessModal'
import EditModal, { EditModalResult } from './modals/edit-modal/EditModal'
import { noop } from 'utils/js/noop'
import { addSeconds, combineDateAndTime, diffSeconds, parseDate } from 'utils/js/date'

interface RaffleHeaderActionsRowProps {
	raffle?: Raffle
}

export const RaffleHeaderActionsRow = ({
	raffle,
}: RaffleHeaderActionsRowProps) => {
	const { raffleInfo } = raffle ?? {}
	const { raffleOptions } = raffleInfo ?? {}

	const router = useRouter()

	const queryClient = useQueryClient()

	const editDisabled =
		[RAFFLE_STATE.Cancelled].includes(raffleInfo?.state as RAFFLE_STATE) ||
		(raffle?.participants ?? []).length > 0

	const removeDisabled =
		[RAFFLE_STATE.Cancelled].includes(raffleInfo?.state as RAFFLE_STATE) ||
		(raffle?.participants ?? []).length > 0

	const myAddress = useAddress()

	const isMyRaffleListing = raffleInfo?.owner === myAddress

	const handleEditClick = async () => {
		if (!raffle) {
			return
		}

		const initialEnd = addSeconds(raffleOptions?.raffleStartDate, raffleOptions?.raffleDuration ?? 0)

		const startDate = (parseDate(raffleOptions?.raffleStartDate) ?? new Date(NaN))

		const initialComment = raffleOptions?.comment ?? ''
		const initialEndDate = initialEnd
		const initialEndTime = initialEnd
		const initialTicketSupply = `${raffleOptions?.maxParticipantNumber ?? 0}`

		const initialTicketPrice = `${
			raffle?.raffleInfo?.raffleTicketPrice?.coin?.amount ??
			raffle?.raffleInfo?.raffleTicketPrice?.cw20Coin?.amount
		}`

		const initialTicketPriceCurrency = 'Luna'

		const [, result] = await asyncAction<EditModalResult>(
			NiceModal.show(EditModal, {
				initialComment,
				initialEndDate,
				initialEndTime,
				initialTicketSupply,
				initialTicketPrice,
				initialTicketPriceCurrency,
			})
		)
		if (result) {
			const {
				endDate,
				endTime,
				ticketSupply,
				comment,
				ticketPrice,
				ticketPriceCurrency = 'Luna',
			} = result

			const end = combineDateAndTime(endDate, endTime)
			const duration = diffSeconds(end, startDate)

			const response = await NiceModal.show(TxBroadcastingModal, {
				transactionAction: RafflesContract.modifyRaffleListing(
					raffle.raffleId,
					{
						maxParticipantNumber: +(ticketSupply ?? 0),
						raffleDuration: Math.floor(duration),
						comment,
					},
					Number(ticketPrice),
					ticketPriceCurrency
				),
				closeOnFinish: true,
			})

			if (response) {
				await queryClient.invalidateQueries({ queryKey: [RAFFLE] })
			}
		}
	}

	const handleRemoveClick = async () => {
		if (!raffle) {
			return
		}
		const [, result] = await asyncAction<RemoveModalProps>(
			NiceModal.show(RemoveModal, {
				raffleId: raffle.raffleId,
			})
		)

		if (result) {
			const cancelRaffleResponse = await NiceModal.show(TxBroadcastingModal, {
				transactionAction: RafflesContract.cancelRaffleListing(
					Number(result.raffleId)
				),
				closeOnFinish: true,
			})

			if (cancelRaffleResponse) {
				await queryClient.invalidateQueries({ queryKey: [RAFFLE] })

				NiceModal.show(RemoveSuccessModal)
			}
		}
	}

	const origin =
		typeof window !== 'undefined' && window.location.origin
			? window.location.origin
			: ''

	return (
		<div className='flex mt-[12.5px] sm:mt-6 md:mt-[22px] flex-1 justify-between'>
			<div className='flex justify-start'>
				<Button
					onClick={() => router.push(ROUTES.RAFFLE_LISTINGS)}
					className='h-10 p-[13px]'
					variant='secondary'
					startIcon={<ArrowLeftIcon />}
				>
					{"Back to Listings"}
				</Button>
			</div>
			{isMyRaffleListing && (
				<div className='flex gap-1.5 justify-end'>
					<IconButton disabled={editDisabled} onClick={handleEditClick}>
						<PenOutlineIcon />
						<div className='ml-[9px] hidden md:block'>{"Edit"}</div>
					</IconButton>
					<IconButton disabled={removeDisabled} onClick={handleRemoveClick}>
						<DeleteOutlineIcon />
						<div className='ml-[9px] hidden md:block'>{"Remove"}</div>
					</IconButton>
					<XShareButton
						text={"Checkout my raffle on Illiquid Labs"}
						url={`${origin}${router.asPath}`}
					>
						<IconButton onClick={noop}>
							<ShareOutlineIcon />
							<div className='ml-[9px] hidden md:block'>{"Share"}</div>
						</IconButton>
					</XShareButton>
				</div>
			)}
		</div>
	)
}


export default RaffleHeaderActionsRow
