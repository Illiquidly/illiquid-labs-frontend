import { getRaffleUrl } from 'constants/routes'
import { getNFTKey } from 'modules/listings/assets'
import { RafflesContract } from 'modules/raffles/contract/rafflesContract'
import { RaffleFormValues } from 'modules/raffles/types'
import { useRaffleTransaction } from 'modules/raffles/useRaffleTransaction'
import { combineDateAndTime, diffSeconds } from 'utils/js/date'

export const useCreateRaffle = () => {
	const runTransaction = useRaffleTransaction()

	return async ({
		selectedNFTs,
		coverNFT,
		ticketPrice,
		ticketSupply,
		endDate,
		endTime,
		comment,
	}: RaffleFormValues) => {
		const coverKey = getNFTKey(coverNFT)
		const duration = diffSeconds(combineDateAndTime(endDate, endTime), new Date())

		const { raffleId, txTerraFinderUrl } = await runTransaction({
			send: () =>
				RafflesContract.createRaffleListing(selectedNFTs, ticketPrice, {
					rafflePreview: selectedNFTs.findIndex(nft => getNFTKey(nft) === coverKey),
					maxParticipantNumber: Number(ticketSupply),
					raffleDuration: Math.floor(duration),
					comment,
				}),
		})

		return {
			transactionUrl: txTerraFinderUrl,
			listingPath: getRaffleUrl(raffleId),
		}
	}
}
