import { CreateListingAddIcon } from 'assets/icons/mixed'
import React from 'react'
import { useTranslation } from 'next-i18next/pages'
import { useWallet, WalletStatus } from '@terra-money/wallet-kit'
import { LinkButton } from 'components/link'
import { OverflowTip } from 'components/ui'
import { Profile } from './profile'
import { NotificationsBell } from './notifications-bell'

interface CreateListingHeaderProps {
	href: string
}

/** Header actions for a listings page: profile, notifications, and create when a wallet is connected. */
export function CreateListingHeader({ href }: CreateListingHeaderProps) {
	const { t } = useTranslation(['common'])
	const wallet = useWallet()

	return (
		<div className='flex gap-1.5 sm:gap-2'>
			<Profile />
			<NotificationsBell />
			{wallet.status === WalletStatus.CONNECTED && (
				<LinkButton
					variant='gradient'
					size='medium'
					href={href}
					className='!p-[11.75px] sm:!px-4 sm:!py-[10px]'
				>
					<CreateListingAddIcon />
					<OverflowTip>
						<div className='ml-2 hidden sm:block'>{t('common:create-listing')}</div>
					</OverflowTip>
				</LinkButton>
			)}
		</div>
	)
}
