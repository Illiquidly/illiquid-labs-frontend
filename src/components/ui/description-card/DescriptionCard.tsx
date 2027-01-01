import React from 'react'
import { cn } from 'utils/cn'

export const StyledDescriptionCard = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex rounded-button flex-col gap-0.5 w-full relative',
			className,
		)}
		{...props}
	/>
)

export const StyledDescriptionCardItem = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex overflow-hidden gap-1 bg-dark300 w-full min-h-10 items-center p-2 text-sm leading-4 text-gray600 first-of-type:rounded-t last-of-type:rounded-b',
			className,
		)}
		{...props}
	/>
)

export function DescriptionCard({
	children,
	...props
}: React.HTMLAttributes<HTMLDivElement>) {
	return <StyledDescriptionCard {...props}>{children}</StyledDescriptionCard>
}

export function DescriptionCardItem({
	children,
	...props
}: React.HTMLAttributes<HTMLDivElement>) {
	return (
		<StyledDescriptionCardItem {...props}>
			<div className='flex w-full overflow-hidden items-center'>{children}</div>
		</StyledDescriptionCardItem>
	)
}
