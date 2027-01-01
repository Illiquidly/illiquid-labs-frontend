import React from 'react'
import { cn } from 'utils/cn'

const DescriptionCard_ = ({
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

const DescriptionCardItem_ = ({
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
	return <DescriptionCard_ {...props}>{children}</DescriptionCard_>
}

export function DescriptionCardItem({
	children,
	...props
}: React.HTMLAttributes<HTMLDivElement>) {
	return (
		<DescriptionCardItem_ {...props}>
			<div className='flex w-full overflow-hidden items-center'>{children}</div>
		</DescriptionCardItem_>
	)
}
