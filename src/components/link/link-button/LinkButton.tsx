import { withForwardRef } from 'hoc'
import React from 'react'
import { cn } from 'utils/cn'
import {
	BUTTON_BASE_CLASS,
	BUTTON_DISABLED_CLASS,
	BUTTON_SIZE_CLASS,
	BUTTON_VARIANT_CLASS,
} from 'components/ui/button/buttonStyles'

import { Link } from '..'

export interface LinkButtonProps {
	fullWidth?: boolean
	disabled?: boolean
	href?: string
	forwardedRef?: React.LegacyRef<HTMLAnchorElement>
	className?: string
	style?: React.CSSProperties

	// Style variants
	variant?:
		| 'primary'
		| 'secondary'
		| 'ghost'
		| 'destructive'
		| 'dark'
		| 'gradient'
		| 'select'

	// Size variants
	size?: 'small' | 'medium' | 'large' | 'extraLarge'

	// Icons
	startIcon?: React.ReactNode
	endIcon?: React.ReactNode

	children?: React.ReactNode
}

/** Horizontal offset wrapper for a link-button start icon. */
export const StartIconContainer = ({
	children,
	className,
	...props
}: React.HTMLAttributes<HTMLSpanElement>) => (
	<span className={cn('mr-[11px]', className)} {...props}>
		{children}
	</span>
)

/** Horizontal offset wrapper for a link-button end icon. */
export const EndIconContainer = ({
	children,
	className,
	...props
}: React.HTMLAttributes<HTMLSpanElement>) => (
	<span className={cn('ml-[11px]', className)} {...props}>
		{children}
	</span>
)

const LinkButton = ({ children, ...props }: LinkButtonProps) => {
	const {
		startIcon,
		endIcon,
		size = 'medium',
		href,
		forwardedRef,
		variant = 'primary',
		fullWidth = false,
		disabled = false,
		className,
		style,
		...attrs
	} = props

	return (
		<Link disabled={disabled} href={href} passHref>
			<div
				ref={forwardedRef as React.Ref<HTMLDivElement>}
				{...attrs}
				className={cn(
					BUTTON_BASE_CLASS,
					BUTTON_SIZE_CLASS[size],
					BUTTON_VARIANT_CLASS[variant],
					fullWidth && 'flex-1',
					disabled && BUTTON_DISABLED_CLASS,
					className
				)}
				style={style}
			>
				{startIcon && <StartIconContainer>{startIcon}</StartIconContainer>}
				{children}
				{endIcon && <EndIconContainer>{endIcon}</EndIconContainer>}
			</div>
		</Link>
	)
}

export default withForwardRef<HTMLAnchorElement, LinkButtonProps>(LinkButton)
