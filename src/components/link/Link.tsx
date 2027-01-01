import React from 'react'
import { useRouter } from 'next/router'
import NextLink from 'next/link'
import { withForwardRef } from 'hoc'

const LinkComponent = ({
	children,
	skipLocaleHandling = false,
	disabled = false,
	forwardedRef = undefined,
	...rest
}) => {
	const router = useRouter()
	const locale = rest?.locale || router?.query.locale || ''
	let href = rest.href || router.asPath
	let skip = skipLocaleHandling
	if (typeof href === 'string' && href.indexOf('http') === 0) {
		skip = true
	}
	if (locale && !skip) {
		href = href
			? `/${locale}${href}`
			: router.pathname.replace('[locale]', locale)
	}

	if (disabled) {
		return children
	}

	return (
		<NextLink ref={forwardedRef} href={href}>
			{children}
		</NextLink>
	)
}

export default withForwardRef<HTMLAnchorElement, any>(LinkComponent)
