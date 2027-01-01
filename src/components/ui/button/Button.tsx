import { ComponentProps, ReactNode } from 'react'

import { ButtonStyle, getButtonClass } from './buttonStyles'

interface Props extends ComponentProps<'button'>, ButtonStyle {
	startIcon?: ReactNode
}

export const Button = ({
	startIcon,
	children,
	size,
	variant,
	fullWidth,
	className,
	type = 'button',
	...buttonProps
}: Props) => (
	<button
		{...buttonProps}
		type={type}
		className={getButtonClass({ size, variant, fullWidth, className })}
	>
		{startIcon && <span className='mr-3'>{startIcon}</span>}
		{children}
	</button>
)
