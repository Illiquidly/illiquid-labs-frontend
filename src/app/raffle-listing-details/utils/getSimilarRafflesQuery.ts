import { OPEN_RAFFLE_STATES } from 'app/raffle-listing-details/constants'
import { SIMILAR_LISTINGS_PAGINATION } from 'modules/listings/constants'
import { SimilarListingsRequest } from 'modules/listings/details/useSimilarListings'
import { RafflesService } from 'modules/raffles/api/rafflesService'
import { raffleKeys } from 'modules/raffles/raffleKeys'

/** Open raffles of other owners, without the one being viewed. */
export const getSimilarRafflesQuery = (
	raffleId: number,
	{ networkName, myAddress, search }: SimilarListingsRequest,
) => ({
	queryKey: raffleKeys.similar({ networkName, search, myAddress, raffleId }),
	queryFn: () =>
		RafflesService.getAllRaffles(
			networkName,
			{
				myAddress,
				search,
				states: OPEN_RAFFLE_STATES,
				excludeMyRaffles: true,
				excludeRaffles: [raffleId],
			},
			SIMILAR_LISTINGS_PAGINATION,
		),
})
