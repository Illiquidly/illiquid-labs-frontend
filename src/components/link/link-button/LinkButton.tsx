import { withForwardRef } from 'hoc'
import React from 'react'
import { cn } from 'utils/cn'
import {
	BUTTON_BASE_CLASS,
	BUTTON_DISABLED_CLASS,
	BUTTON_SIZE_CLASS,
	BUTTON_VARIANT_CLASS,
} from 'components/ui/button/buttonStyles'
import { SxStyleObject, useSx } from 'components/ui/sx'

import { Link } from '..'

export interface LinkButtonProps {
	fullWidth?: boolean
	disabled?: boolean
	sx?: SxStyleObject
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
		sx,
		className,
		style,
		...attrs
	} = props

	const sxProps = useSx(sx)

	return (
		<>
			{sxProps.styleTag}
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
						className,
						sxProps.className
					)}
					style={style}
				>
					{startIcon && <StartIconContainer>{startIcon}</StartIconContainer>}
					{children}
					{endIcon && <EndIconContainer>{endIcon}</EndIconContainer>}
				</div>
			</Link>
		</>
	)
}

LinkButton.defaultProps = {
	fullWidth: false,
	disabled: false,
	href: undefined,

	// Style variant
	variant: 'primary',

	// Size variants
	size: 'medium',

	sx: {},
}

export default withForwardRef<HTMLAnchorElement, LinkButtonProps>(LinkButton)
