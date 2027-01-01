import { useQuery } from '@tanstack/react-query'
import { RaffleGridController } from 'components/shared/raffle'
import { GRID_TYPE } from 'components/shared/raffle/GridController'
import { ListingsYouMightLike } from 'components/listing-details/ListingsYouMightLike'
import { RAFFLES } from 'constants/useQueryKeys'
import useAddress from 'hooks/useAddress'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import { RafflesService, RAFFLE_STATE } from 'services/api/rafflesService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

export interface RaffleListingsYouMightLikeProps {
	search: string
	raffleId?: string | number
}

function RaffleListingsYouMightLike({
	search,
	raffleId,
}: RaffleListingsYouMightLikeProps) {
	const networkName = getNetworkName()
	const myAddress = useAddress()
	const { data: verifiedCollections } = useVerifiedCollections()

	const { data: raffles, isLoading } = useQuery({
		queryKey: [RAFFLES, networkName, search, myAddress],
		queryFn: async () =>
			RafflesService.getAllRaffles(
				networkName,
				{
					myAddress,
					search,
					states: [RAFFLE_STATE.Created, RAFFLE_STATE.Started],
					excludeMyRaffles: true,
					...(raffleId != null ? { excludeRaffles: [raffleId] } : {}),
				},
				{
					page: 1,
					limit: 15,
				},
			),
		retry: true,
	})

	return (
		<ListingsYouMightLike title={'Raffles You Might Like'}>
			<RaffleGridController
				raffles={raffles?.data ?? []}
				isLoading={isLoading}
				verifiedCollections={verifiedCollections}
				gridType={Number(Boolean(GRID_TYPE.SMALL))}
			/>
		</ListingsYouMightLike>
	)
}

export default RaffleListingsYouMightLike
