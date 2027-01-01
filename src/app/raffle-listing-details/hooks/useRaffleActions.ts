import { getRafflePermissions } from 'app/raffle-listing-details/utils/getRafflePermissions'
import { RAFFLE_CREATE_LISTING } from 'constants/routes'
import { removeListing } from 'modules/listings/details/removeListing'
import { DrandService } from 'modules/raffles/api/drandService'
import { Raffle } from 'modules/raffles/api/rafflesService'
import { RafflesContract } from 'modules/raffles/contract/rafflesContract'
import { useRaffleTransaction } from 'modules/raffles/useRaffleTransaction'
import { TxReceipt } from 'modules/transactions/types'
import { useAddress } from 'modules/wallet/useAddress'
import { combineDateAndTime, diffSeconds } from 'utils/js/date'

/** What the viewer can do with a raffle, and the dialogs and transactions to do it. */
export const useRaffleActions = (raffle: Raffle) => {
	const myAddress = useAddress()
	const sendTransaction = useRaffleTransaction()
	const { raffleId, raffleInfo } = raffle
	const { raffleTicketPrice, raffleOptions } = raffleInfo

	const runTransaction = (send: () => Promise<TxReceipt>) =>
		sendTransaction({ raffleId, send })

	const edit = async () => {
		const { openEditRaffleDialog } =
			await import('app/raffle-listing-details/editRaffleDialog')
		const values = await openEditRaffleDialog(raffle)
		const duration = diffSeconds(
			combineDateAndTime(values.endDate, values.endTime),
			raffleOptions.raffleStartDate,
		)

		await runTransaction(() =>
			RafflesContract.modifyRaffleListing(
				raffleId,
				{
					maxParticipantNumber: Number(values.ticketSupply),
					raffleDuration: Math.floor(duration),
					comment: values.comment,
				},
				Number(values.ticketPrice),
				values.ticketPriceCurrency,
			),
		)
	}

	const remove = () =>
		removeListing({
			remove: () =>
				runTransaction(() => RafflesContract.cancelRaffleListing(raffleId)),
			createHref: RAFFLE_CREATE_LISTING,
		})

	const buyTickets = async () => {
		const { openBuyTicketsDialog } =
			await import('app/raffle-listing-details/buyTicketsDialog')
		const ticketCount = await openBuyTicketsDialog(raffle)

		await runTransaction(() =>
			RafflesContract.purchaseRaffleTickets(
				raffleId,
				ticketCount,
				raffleTicketPrice.coin.rawAmount,
				raffleTicketPrice.cw20Coin,
			),
		)
	}

	const draw = () => runTransaction(() => RafflesContract.drawRaffle(raffleId))

	const provideRandomness = async () => {
		const randomness = await DrandService.getRandomness()

		await runTransaction(() =>
			RafflesContract.provideRandomness(raffleId, randomness),
		)
	}

	return {
		permissions: getRafflePermissions(raffle, myAddress),
		edit,
		remove,
		buyTickets,
		draw,
		provideRandomness,
	}
}
