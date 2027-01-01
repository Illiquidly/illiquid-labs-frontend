import React from 'react'
import NextLink from 'next/link'
import { withForwardRef } from 'hoc'

const LinkComponent = ({
	children,
	disabled = false,
	forwardedRef = undefined,
	...rest
}) => {
	if (disabled) {
		return children
	}

	return (
		<NextLink ref={forwardedRef} href={rest.href}>
			{children}
		</NextLink>
	)
}

export default withForwardRef<HTMLAnchorElement, any>(LinkComponent)
