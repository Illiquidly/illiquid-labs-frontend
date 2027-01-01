import React from 'react'
import { cn } from 'utils/cn'

type DivProps = React.HTMLAttributes<HTMLDivElement>

/** Dashboard page heading used for watch-list and activity titles. */
export const Title = ({ className, ...props }: DivProps) => (
	<div
		className={cn(
			"font-['Inter'] text-[34px] font-bold leading-[48px]",
			className,
		)}
		{...props}
	/>
)

/** Dashboard section heading used above offer lists. */
export const SectionTitle = ({ className, ...props }: DivProps) => (
	<div
		className={cn(
			"font-['Inter'] text-[26px] font-semibold leading-6",
			className,
		)}
		{...props}
	/>
)

/** Dark activity panel that wraps empty states and offer content. */
export const ActivityCard = ({ className, ...props }: DivProps) => (
	<div
		className={cn(
			'flex flex-1 flex-col rounded-panel bg-dark400 px-8 shadow-small sm:px-4.5',
			className,
		)}
		{...props}
	/>
)

/** Centered empty-state layout inside an activity card. */
export const ActivityCardEmptyContainer = ({
	className,
	...props
}: DivProps) => (
	<div
		className={cn(
			'flex h-[448px] flex-col items-center justify-center gap-4 sm:h-[472px] sm:gap-6',
			className,
		)}
		{...props}
	/>
)

/** Loading placeholder that keeps the activity list height stable. */
export const ActivityLoadingContainer = ({ className, ...props }: DivProps) => (
	<div
		className={cn(
			'flex h-[448px] min-h-[1003px] items-center justify-center gap-4 sm:h-[472px] sm:gap-6',
			className,
		)}
		{...props}
	/>
)

/** Empty-state copy shown when a dashboard activity list has no offers. */
export const ActivityCardEmptyTitle = ({ className, ...props }: DivProps) => (
	<div
		className={cn(
			"flex items-center text-center font-['Inter'] text-base font-normal leading-6 text-gray1000 sm:text-2xl sm:leading-8",
			className,
		)}
		{...props}
	/>
)

/** Gives accordion filter content a little space below the controls. */
export const AccordionContentWrapper = ({ className, ...props }: DivProps) => (
	<div className={cn('mb-2 flex-1', className)} {...props} />
)
