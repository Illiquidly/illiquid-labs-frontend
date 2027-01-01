import React from 'react'
import { cn } from 'utils/cn'

type VisibilityProps = React.HTMLAttributes<HTMLDivElement>

/** Renders children only below the tablet breakpoint. */
export const OnlyOnMobile = ({ className, ...props }: VisibilityProps) => (
	<div className={cn('block sm:hidden', className)} {...props} />
)

/** Renders children only between the tablet and desktop breakpoints. */
export const OnlyOnTablet = ({ className, ...props }: VisibilityProps) => (
	<div className={cn('hidden sm:block md:hidden', className)} {...props} />
)

/** Renders children on mobile and tablet, hiding them from desktop up. */
export const OnlyMobileAndTablet = ({
	className,
	...props
}: VisibilityProps) => (
	<div className={cn('block md:hidden', className)} {...props} />
)

/** Renders children from the desktop breakpoint up. */
export const OnlyOnDesktop = ({ className, ...props }: VisibilityProps) => (
	<div className={cn('hidden md:block', className)} {...props} />
)
