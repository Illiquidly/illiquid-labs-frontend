import React from 'react'
import { cn } from 'utils/cn'

interface Props extends React.HTMLAttributes<HTMLDivElement> {
	children: React.ReactNode
}

/** Centers page content and applies the shared horizontal layout padding. */
export const LayoutContainer = ({ className, children, ...props }: Props) => {
	return (
		<div
			className={cn(
				'relative mx-auto w-full max-w-[1272px] px-4 sm:px-8 md:px-8 lg:px-4',
				className
			)}
			{...props}
		>
			{children}
		</div>
	)
}

export default LayoutContainer
