import React from 'react'
import { cn } from 'utils/cn'

export type CardProps = React.HTMLAttributes<HTMLDivElement>

const Card = React.forwardRef<HTMLDivElement, CardProps>(
	({ className, style, children, ...props }, ref) => {
		return (
			<div
				ref={ref}
				className={cn(
					'flex flex-1 flex-col bg-dark300 border border-dark500 shadow-small rounded-button',
					className,
				)}
				style={style}
				{...props}
			>
				{children}
			</div>
		)
	},
)

Card.displayName = 'Card'

export default Card
