import { withForwardRef } from 'hoc'
import { noop } from 'lodash'
import React, { MouseEventHandler } from 'react'
import { cn } from 'utils/cn'
import { SxStyleObject, useSx } from '../sx'
import {
	BUTTON_BASE_CLASS,
	BUTTON_SIZE_CLASS,
	BUTTON_VARIANT_CLASS,
} from './buttonStyles'

export type ButtonTypeVariants =
	| 'primary'
	| 'secondary'
	| 'ghost'
	| 'destructive'
	| 'dark'
	| 'gradient'
	| 'select'

export type ButtonSizeVariants = 'small' | 'medium' | 'large' | 'extraLarge'

export interface ButtonProps
	extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
	fullWidth?: boolean
	disabled?: boolean
	sx?: SxStyleObject
	forwardedRef?: React.LegacyRef<HTMLButtonElement | HTMLAnchorElement>

	variant?: ButtonTypeVariants

	size?: ButtonSizeVariants

	startIcon?: React.ReactNode
	endIcon?: React.ReactNode

	children: React.ReactNode
	onClick?: MouseEventHandler<HTMLButtonElement>
}

/** Horizontal offset wrapper for a button start icon. */
export const StartIconContainer = ({
	children,
	className,
	...props
}: React.HTMLAttributes<HTMLSpanElement>) => (
	<span className={cn('mr-[11px]', className)} {...props}>
		{children}
	</span>
)

/** Horizontal offset wrapper for a button end icon. */
export const EndIconContainer = ({
	children,
	className,
	...props
}: React.HTMLAttributes<HTMLSpanElement>) => (
	<span className={cn('ml-[11px]', className)} {...props}>
		{children}
	</span>
)

const Button = (props: ButtonProps) => {
	const {
		startIcon,
		endIcon,
		children,
		size = 'medium',
		forwardedRef,
		sx,
		variant = 'primary',
		fullWidth = false,
		className,
		style,
		type = 'button',
		...attrs
	} = props

	const sxProps = useSx(sx)

	return (
		<>
			{sxProps.styleTag}
			<button
				{...attrs}
				type={type}
				ref={forwardedRef as React.Ref<HTMLButtonElement>}
				className={cn(
					BUTTON_BASE_CLASS,
					BUTTON_SIZE_CLASS[size],
					BUTTON_VARIANT_CLASS[variant],
					fullWidth && 'flex-1',
					className,
					sxProps.className
				)}
				style={style}
			>
				{startIcon && <StartIconContainer>{startIcon}</StartIconContainer>}
				{children}
				{endIcon && <EndIconContainer>{endIcon}</EndIconContainer>}
			</button>
		</>
	)
}

Button.defaultProps = {
	fullWidth: false,
	disabled: false,

	// Style variant
	variant: 'primary',

	// Size variants
	size: 'medium',
	type: 'button',

	onClick: noop,
	sx: {},
}

export default withForwardRef<HTMLButtonElement, ButtonProps>(Button)
