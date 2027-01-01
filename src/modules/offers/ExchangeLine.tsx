import { TradeIcon } from 'assets/icons/mixed/TradeIcon'

/** Divider between the two sides of an offer: across on small screens, down the middle on desktop. */
export const ExchangeLine = () => (
	<div className='my-2.5 flex items-center gap-0.5 md:mx-2.5 md:my-0 md:flex-col'>
		<div className='h-px flex-1 bg-dark500 md:h-auto md:w-px' />
		<div className='flex h-5 w-5 rotate-90 items-center justify-center rounded-md border-2 border-dark400 bg-primary100 md:rotate-0'>
			<TradeIcon color='#012539' width='12px' height='12px' />
		</div>
		<div className='h-px flex-1 bg-dark500 md:h-auto md:w-px' />
	</div>
)
