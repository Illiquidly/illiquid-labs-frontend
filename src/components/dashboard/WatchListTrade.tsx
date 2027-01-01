import Image from 'next/image'
import watchListTradesImage from 'assets/images/watch-list-trades.webp'
import * as ROUTES from 'constants/routes'
import WatchListEmptyState from './WatchListEmptyState'

function WatchListTrade() {
	return (
		<WatchListEmptyState
			listingsHref={ROUTES.TRADE_LISTINGS}
			asset={
				<Image
					src={watchListTradesImage}
					width={280}
					height={205}
					alt=''
					className='h-full w-full object-contain'
				/>
			}
		/>
	)
}

export default WatchListTrade
