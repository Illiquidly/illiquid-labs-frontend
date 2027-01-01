import React from 'react'
import { cn } from 'utils/cn'

interface ModalLayoutContainerProps extends React.HTMLAttributes<HTMLDivElement> {
	children?: React.ReactNode
}

/** Centers modal content and applies the shared modal padding. */
export const ModalLayoutContainer = ({
	className,
	children,
	...props
}: ModalLayoutContainerProps) => {
	return (
		<div
			className={cn(
				'relative mx-auto w-full max-w-[668px] px-4 py-4 sm:px-8 sm:py-8 md:px-8 md:py-8 lg:px-4 lg:py-4',
				className,
			)}
			{...props}
		>
			{children}
		</div>
	)
}
