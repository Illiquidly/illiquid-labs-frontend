import { useQuery } from '@tanstack/react-query'

import { GRID_TYPE, TradeGridController } from 'components/shared/trade'
import { ListingsYouMightLike } from 'components/listing-details/ListingsYouMightLike'
import { TRADES } from 'constants/useQueryKeys'
import useAddress from 'hooks/useAddress'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import { TradesService, TRADE_STATE } from 'services/api/tradesService'
import { isNil } from 'lodash'
import { getNetworkName } from 'utils/blockchain/terraUtils'
import { useTranslation } from 'next-i18next/pages'

export interface TradeListingsYouMightLikeProps {
	search: string
	tradeId?: string | number
}

function TradeListingsYouMightLike({
	search,
	tradeId,
}: TradeListingsYouMightLikeProps) {
	const networkName = getNetworkName()
	const { t } = useTranslation(['common', 'trade-listings'])
	const myAddress = useAddress()
	const { data: verifiedCollections } = useVerifiedCollections()

	const { data: trades, isLoading } = useQuery(
		[TRADES, networkName, search, myAddress],
		async () =>
			TradesService.getAllTrades(
				networkName,
				{
					myAddress,
					search,
					states: [TRADE_STATE.Published, TRADE_STATE.Countered],
					excludeMyTrades: true,
					...(!isNil(tradeId) ? { excludeTrades: [tradeId] } : {}),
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
		<ListingsYouMightLike title={t('trade-listings:you-might-like')}>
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
