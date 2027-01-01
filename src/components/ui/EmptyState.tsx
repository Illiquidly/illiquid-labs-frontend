import { ReactNode } from 'react'

import { EmptyBox } from 'assets/images/EmptyBox'

interface Props {
	message: ReactNode
	/** Way out of the empty state, e.g. a link to the listings. */
	action?: ReactNode
}

/** Illustration and message for a list with nothing in it. */
export const EmptyState = ({ message, action }: Props) => (
	<div className='flex min-h-[448px] flex-1 flex-col items-center justify-center gap-4 px-4 text-center sm:min-h-[472px] sm:gap-6'>
		<EmptyBox />
		<div className='max-w-[524px] font-body text-base leading-6 text-gray1000 sm:text-2xl sm:leading-8'>
			{message}
		</div>
		{action}
	</div>
)
