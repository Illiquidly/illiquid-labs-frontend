import { ReactNode } from 'react'

interface Props {
	children: ReactNode
}

/** Centers page content and applies the shared horizontal padding. */
export const LayoutContainer = ({ children }: Props) => (
	<div className='relative mx-auto w-full max-w-[1272px] px-4 sm:px-8'>
		{children}
	</div>
)
