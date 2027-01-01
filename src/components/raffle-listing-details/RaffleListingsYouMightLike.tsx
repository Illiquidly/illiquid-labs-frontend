import { useQuery } from '@tanstack/react-query'
import { RaffleGridController } from 'components/shared/raffle'
import { GRID_TYPE } from 'components/shared/raffle/GridController'
import { ListingsYouMightLike } from 'components/listing-details/ListingsYouMightLike'
import { RAFFLES } from 'constants/useQueryKeys'
import useAddress from 'hooks/useAddress'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import { isNil } from 'lodash'
import { useTranslation } from 'next-i18next/pages'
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
	const { t } = useTranslation(['common', 'raffle-listings'])
	const myAddress = useAddress()
	const { data: verifiedCollections } = useVerifiedCollections()

	const { data: raffles, isLoading } = useQuery(
		[RAFFLES, networkName, search, myAddress],
		async () =>
			RafflesService.getAllRaffles(
				networkName,
				{
					myAddress,
					search,
					states: [RAFFLE_STATE.Created, RAFFLE_STATE.Started],
					excludeMyRaffles: true,
					...(!isNil(raffleId) ? { excludeRaffles: [raffleId] } : {}),
				},
				{
					page: 1,
					limit: 15,
				}
			),
		{
			retry: true,
		}
	)

	return (
		<ListingsYouMightLike title={t('raffle-listings:you-might-like')}>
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
