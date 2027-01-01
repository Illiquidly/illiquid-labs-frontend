import Image from 'next/image'
import watchListLoansImage from 'assets/images/watch-list-loans.webp'
import * as ROUTES from 'constants/routes'
import WatchListEmptyState from './WatchListEmptyState'

function WatchListLoans() {
	return (
		<WatchListEmptyState
			listingsHref={ROUTES.LOAN_LISTINGS}
			asset={
				<Image
					src={watchListLoansImage}
					width={280}
					height={158}
					alt=''
					className='h-full w-full object-contain'
				/>
			}
		/>
	)
}

export default WatchListLoans
