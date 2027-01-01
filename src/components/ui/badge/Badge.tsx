import React from 'react'
import { cn } from 'utils/cn'
import { resolveThemeColor } from '../sx'

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
	bg?: string
}

const BADGE_BG_CLASS: Record<string, string> = {
	primary200: 'bg-primary200',
	error200: 'bg-error200',
	success200: 'bg-success200',
	warning200: 'bg-warning200',
}

/** Pill badge used for listing and offer states. */
export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
	({ className, bg, style, children, ...props }, ref) => {
		const tokenBgClass = bg ? BADGE_BG_CLASS[bg] : undefined
		const backgroundColor =
			bg && !tokenBgClass ? resolveThemeColor(bg) : undefined

		return (
			<div
				ref={ref}
				className={cn(
					'flex flex-row justify-center items-center px-2 py-0.5 rounded-2xl font-[Inter] not-italic font-medium text-xs leading-[18px]',
					tokenBgClass,
					className
				)}
				style={{
					...(backgroundColor ? { backgroundColor } : {}),
					...style,
				}}
				{...props}
			>
				{children}
			</div>
		)
	}
)

Badge.displayName = 'Badge'
