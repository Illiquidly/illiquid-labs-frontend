import React from 'react'
import { cn } from 'utils/cn'

interface Props {
	name: string
	value: string
}

/** Card shell for a single attribute name/value pair. */
export const StyledAttributeCard = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex-col p-[11px] bg-dark400 border border-transparent rounded-button flex items-center gap-1',
			className
		)}
		{...props}
	/>
)

/** Attribute label. Kept as a component so Emotion callers can wrap it. */
export const StyledAttributeName = React.forwardRef<
	HTMLParagraphElement,
	React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
	<p
		ref={ref}
		className={cn(
			"m-0 font-[Inter] not-italic font-semibold text-xs leading-4 tracking-[-0.02] mb-[3px] text-gray700 flex items-start uppercase text-left",
			className
		)}
		{...props}
	/>
))

StyledAttributeName.displayName = 'StyledAttributeName'

/** Attribute value. Kept as a component so Emotion callers can wrap it. */
export const StyledAttributeValue = React.forwardRef<
	HTMLParagraphElement,
	React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
	<p
		ref={ref}
		className={cn(
			"m-0 font-[Inter] not-italic font-bold text-xs leading-4 text-gray1000 flex items-start text-left",
			className
		)}
		{...props}
	/>
))

StyledAttributeValue.displayName = 'StyledAttributeValue'

export const AttributeCard = ({ name, value }: Props) => {
	return (
		<StyledAttributeCard>
			<StyledAttributeName>{name}</StyledAttributeName>
			<StyledAttributeValue>{value}</StyledAttributeValue>
		</StyledAttributeCard>
	)
}

export default AttributeCard
