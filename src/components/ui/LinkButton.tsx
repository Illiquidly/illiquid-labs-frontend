import Link from 'next/link'
import { ComponentProps, ReactNode } from 'react'

import { ButtonStyle, getButtonClass } from './button/buttonStyles'

interface Props extends ComponentProps<typeof Link>, ButtonStyle {
	startIcon?: ReactNode
}

/** Link that looks like a `Button`. */
export const LinkButton = ({
	startIcon,
	children,
	size,
	variant,
	fullWidth,
	className,
	...linkProps
}: Props) => (
	<Link
		{...linkProps}
		className={getButtonClass({ size, variant, fullWidth, className })}
	>
		{startIcon && <span className='mr-3'>{startIcon}</span>}
		{children}
	</Link>
)
