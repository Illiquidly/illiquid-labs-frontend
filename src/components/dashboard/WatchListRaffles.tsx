import Image from 'next/image'
import watchListRafflesImage from 'assets/images/watch-list-raffles.webp'
import * as ROUTES from 'constants/routes'
import WatchListEmptyState from './WatchListEmptyState'

function WatchListRaffles() {
	return (
		<WatchListEmptyState
			listingsHref={ROUTES.RAFFLE_LISTINGS}
			asset={
				<Image
					src={watchListRafflesImage}
					width={280}
					height={404}
					alt=''
					className='h-full w-full object-contain'
				/>
			}
		/>
	)
}

export default WatchListRaffles
