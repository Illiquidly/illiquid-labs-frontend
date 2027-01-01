import React from 'react'
import { useTranslation } from 'next-i18next/pages'
import { LinkButton } from 'components/link'

interface ExitHeaderButtonProps {
	href: string
	labelKey: 'common:exit-create-listing' | 'common:exit-send'
}

/** Secondary header link that leaves a create or send flow. */
export function ExitHeaderButton({ href, labelKey }: ExitHeaderButtonProps) {
	const { t } = useTranslation(['common'])

	return (
		<LinkButton
			className='overflow-hidden text-ellipsis whitespace-nowrap px-[10px] text-xs sm:px-4 sm:text-sm'
			variant='secondary'
			size='medium'
			href={href}
		>
			{t(labelKey)}
		</LinkButton>
	)
}
