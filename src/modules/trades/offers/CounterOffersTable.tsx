import { Column } from 'components/ui/DataTable'
import { LoadMoreButton } from 'components/ui/LoadMoreButton'
import { RelativeTime } from 'components/ui/RelativeTime'
import { getCoins, getNFTs } from 'modules/listings/assets'
import { NFTsCell } from 'modules/nfts/NFTsCell'
import { CoinsCell } from 'modules/offers/CoinsCell'
import { OfferActions } from 'modules/offers/OfferActions'
import { UsersTable } from 'modules/offers/UsersTable'
import { CounterTrade } from 'modules/trades/api/counterTradesService'
import { Trade } from 'modules/trades/api/tradesService'
import { useCounterOfferActions } from './useCounterOfferActions'
import { useCounterOffers } from './useCounterOffers'
import { viewCounterOffer } from './viewCounterOffer'

const VISIBLE_NFTS = 5

const COLUMNS: Column<CounterTrade>[] = [
	{
		title: 'NFTs',
		render: ({ tradeInfo }) => (
			<NFTsCell
				nfts={getNFTs(tradeInfo.associatedAssets)}
				visibleCount={VISIBLE_NFTS}
			/>
		),
	},
	{
		title: 'Tokens',
		render: ({ tradeInfo }) => (
			<CoinsCell coins={getCoins(tradeInfo.associatedAssets)} />
		),
	},
	{
		title: 'Status',
		render: ({ tradeInfo }) => (
			<div className='capitalize'>{tradeInfo.state}</div>
		),
	},
	{
		title: 'Date',
		render: ({ tradeInfo }) => (
			<div className='min-w-[100px]'>
				<RelativeTime date={tradeInfo.additionalInfo?.time} />
			</div>
		),
	},
]

interface Props {
	trade: Trade
	/** Squares off the top corners, for a table directly below a card. */
	isAttachedToCard?: boolean
}

/** Offers made on a trade, with what the viewer can do about each. */
export const CounterOffersTable = ({ trade, isAttachedToCard }: Props) => {
	const offers = useCounterOffers(trade.tradeId)
	const { getActions } = useCounterOfferActions(trade)

	return (
		<UsersTable
			isAttachedToCard={isAttachedToCard}
			rows={offers.items}
			getAddress={({ tradeInfo }) => tradeInfo.owner}
			getComment={({ tradeInfo }) =>
				tradeInfo.additionalInfo?.ownerComment?.comment
			}
			onRowClick={viewCounterOffer}
			columns={[
				...COLUMNS,
				{
					title: '',
					hasActions: true,
					render: offer => (
						<OfferActions className='flex gap-3' actions={getActions(offer)} />
					),
				},
			]}
		>
			<LoadMoreButton className='mt-3' list={offers} />
		</UsersTable>
	)
}
