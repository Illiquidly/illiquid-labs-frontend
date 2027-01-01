import React from 'react'
import { cn } from 'utils/cn'

interface Props {
	name: string
	value: string
}

/** Card shell for a single attribute name/value pair. */
export const AttributeCardContainer = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex-col p-3 bg-dark400 border border-transparent rounded-button flex items-center gap-1',
			className,
		)}
		{...props}
	/>
)

/** Attribute label. Kept as a component so Emotion callers can wrap it. */
export const AttributeCardName = React.forwardRef<
	HTMLParagraphElement,
	React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
	<p
		ref={ref}
		className={cn(
			'm-0 font-body font-semibold text-xs leading-4 tracking-[-0.02] mb-1 text-gray700 flex items-start uppercase text-left',
			className,
		)}
		{...props}
	/>
))

AttributeCardName.displayName = 'AttributeCardName'

/** Attribute value. Kept as a component so Emotion callers can wrap it. */
export const AttributeCardValue = React.forwardRef<
	HTMLParagraphElement,
	React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
	<p
		ref={ref}
		className={cn(
			'm-0 font-body font-bold text-xs leading-4 text-gray1000 flex items-start text-left',
			className,
		)}
		{...props}
	/>
))

AttributeCardValue.displayName = 'AttributeCardValue'

const AttributeCard = ({ name, value }: Props) => {
	return (
		<AttributeCardContainer>
			<AttributeCardName>{name}</AttributeCardName>
			<AttributeCardValue>{value}</AttributeCardValue>
		</AttributeCardContainer>
	)
}

export default AttributeCard
