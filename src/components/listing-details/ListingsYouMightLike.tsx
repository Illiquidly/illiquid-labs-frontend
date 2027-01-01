import { HTMLAttributes, ReactNode } from 'react'
import { cn } from 'utils/cn'

/** Props for the listing-detail "you might like" chrome. */
export interface ListingsYouMightLikeProps {
	title: string
	children: ReactNode
	className?: string
}

/** Title and grid container shared by trade, loan, and raffle listing details. */
export const ListingsYouMightLike = ({
	title,
	children,
	className,
	...props
}: ListingsYouMightLikeProps & HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('flex min-h-[400px] flex-col pb-12', className)} {...props}>
		<div className='mb-4 sm:mb-[25px]'>
			<div className="flex font-['Inter'] not-italic font-semibold text-xl leading-7 sm:text-2xl">
				{title}
			</div>
		</div>
		<div className='w-full'>{children}</div>
	</div>
)
