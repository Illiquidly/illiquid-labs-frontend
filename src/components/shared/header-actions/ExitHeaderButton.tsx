import React from 'react'
import { LinkButton } from 'components/link'

interface ExitHeaderButtonProps {
	href: string
	label: string
}

/** Secondary header link that leaves a create or send flow. */
export function ExitHeaderButton({ href, label }: ExitHeaderButtonProps) {
	return (
		<LinkButton
			className='overflow-hidden text-ellipsis whitespace-nowrap px-[10px] text-xs sm:px-4 sm:text-sm'
			variant='secondary'
			size='medium'
			href={href}
		>
			{label}
		</LinkButton>
	)
}
