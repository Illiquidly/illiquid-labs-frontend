import { useQuery } from '@tanstack/react-query'

import { GRID_TYPE, TradeGridController } from 'components/shared/trade'
import { ListingsYouMightLike } from 'components/listing-details/ListingsYouMightLike'
import { TRADES } from 'constants/useQueryKeys'
import useAddress from 'hooks/useAddress'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import { TradesService, TRADE_STATE } from 'services/api/tradesService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

export interface TradeListingsYouMightLikeProps {
	search: string
	tradeId?: string | number
}

function TradeListingsYouMightLike({
	search,
	tradeId,
}: TradeListingsYouMightLikeProps) {
	const networkName = getNetworkName()
	const myAddress = useAddress()
	const { data: verifiedCollections } = useVerifiedCollections()

	const { data: trades, isLoading } = useQuery({
		queryKey: [TRADES, networkName, search, myAddress],
		queryFn: async () =>
			TradesService.getAllTrades(
				networkName,
				{
					myAddress,
					search,
					states: [TRADE_STATE.Published, TRADE_STATE.Countered],
					excludeMyTrades: true,
					...(tradeId != null ? { excludeTrades: [tradeId] } : {}),
				},
				{
					page: 1,
					limit: 15,
				},
			),
		retry: true,
	})

	return (
		<ListingsYouMightLike title={'Trade Listings You Might Like'}>
			<TradeGridController
				trades={trades?.data ?? []}
				isLoading={isLoading}
				verifiedCollections={verifiedCollections}
				gridType={Number(Boolean(GRID_TYPE.SMALL))}
			/>
		</ListingsYouMightLike>
	)
}

export default TradeListingsYouMightLike
