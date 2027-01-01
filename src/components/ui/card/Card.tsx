import React from 'react'
import { cn } from 'utils/cn'
import { SxStyleObject, useSx } from '../sx'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
	sx?: SxStyleObject
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
	({ className, sx, style, children, ...props }, ref) => {
		const sxProps = useSx(sx)

		return (
			<>
				{sxProps.styleTag}
				<div
					ref={ref}
					className={cn(
						'flex flex-1 flex-col bg-dark300 border border-dark500 shadow-small rounded-button',
						className,
						sxProps.className
					)}
					style={style}
					{...props}
				>
					{children}
				</div>
			</>
		)
	}
)

Card.displayName = 'Card'

export default Card
