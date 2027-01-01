import NiceModal from '@ebay/nice-modal-react'
import React from 'react'
import { Img } from 'react-image'
import { useWallet, WalletStatus } from '@terra-money/wallet-kit'
import { useTranslation } from 'next-i18next/pages'

import {
	ChevronDownSmallIcon,
	ChevronUpSmallIcon,
} from 'assets/icons/24ptOutline'
import { AvatarIcon } from 'assets/icons/mixed'
import ViewUserProfileModal, {
	ViewUserProfileModalProps,
	ViewUserProfileResultProps,
} from 'components/shared/modals/view-user-profile-modal/ViewUserProfileModal'
import { Button, OverflowTip } from 'components/ui'
import { HEADER_HEIGHT } from 'constants/components'
import useAddress, { NO_WALLET } from 'hooks/useAddress'
import useNameService from 'hooks/useNameService'
import { fromIPFSImageURLtoImageURL } from 'utils/blockchain/ipfs'
import { asyncAction } from 'utils/js/asyncAction'
import getShortText from 'utils/js/getShortText'
import { MyNFTsModal } from 'components/shared/modals'
import { ConnectWalletModal } from 'components/shared/modals/connect-wallet-modal/ConnectWalletModal'

const dropdownItemClassName =
	"flex h-10 cursor-pointer items-center justify-start rounded-none border border-dark500 px-4 font-['Inter'] text-sm font-semibold not-italic leading-[17px] first:rounded-t-md last:rounded-b-md hover:bg-dark100 active:bg-dark300"

export default function Profile() {
	const [expanded, setExpanded] = React.useState(false)

	const myAddress = useAddress()

	const wallet = useWallet()

	const [nameServiceInfo] = useNameService([myAddress])

	const { t } = useTranslation(['common'])

	const disconnectWallet = () => {
		wallet.disconnect()

		setExpanded(false)
	}

	const connectWallet = () => {
		NiceModal.show(ConnectWalletModal)

		setExpanded(false)
	}

	const viewMyProfile = React.useCallback(async () => {
		setExpanded(false)

		await asyncAction<ViewUserProfileResultProps>(
			NiceModal.show(ViewUserProfileModal, {
				user: nameServiceInfo,
			} as ViewUserProfileModalProps)
		)
	}, [nameServiceInfo])

	const viewMyCollections = async () => {
		setExpanded(false)

		await NiceModal.show(MyNFTsModal, {
			selectedNFTs: [],
			title: t('common:my-nfts'),
			inViewMode: true,
		})
	}

	const publicName =
		nameServiceInfo?.extension?.publicName ?? nameServiceInfo?.extension?.name

	return (
		<div className='relative'>
			<Button
				onClick={() => setExpanded(prevExpanded => !prevExpanded)}
				variant='secondary'
				className='!p-[6px] sm:w-[179px]'
			>
				<div className='flex gap-0.5 sm:gap-2'>
					<div className='h-7 w-7'>
						{nameServiceInfo?.extension?.image ? (
							<Img
								src={fromIPFSImageURLtoImageURL(nameServiceInfo?.extension?.image)}
								className='h-full w-full rounded-lg'
							/>
						) : (
							<AvatarIcon width='100%' height='100%' />
						)}
					</div>

					<div className='hidden flex-col items-start gap-0.5 overflow-hidden sm:flex sm:w-[107px]'>
						<OverflowTip>
							<div className="font-['Inter'] text-xs font-bold not-italic leading-3 text-gray1000">
								{publicName ?? t('common:unnamed')}
							</div>
						</OverflowTip>
						<div className="font-['Inter'] text-xs font-bold not-italic leading-3 text-[#b8bac1]">
							{myAddress === NO_WALLET
								? t(`common:${NO_WALLET}`)
								: getShortText(myAddress, 6)}
						</div>
					</div>

					<div className='flex'>
						{expanded ? <ChevronUpSmallIcon /> : <ChevronDownSmallIcon />}
					</div>
				</div>
			</Button>
			{expanded && (
				<>
					<div
						className='fixed left-0 right-0 top-[var(--header-offset)] z-header-popup mx-4 sm:absolute sm:left-auto sm:right-auto sm:top-auto sm:mx-0 sm:mt-1 sm:w-[179px]'
						style={
							{
								'--header-offset': `calc(${HEADER_HEIGHT} - 8px)`,
							} as React.CSSProperties
						}
					>
						<div className='flex w-full flex-col rounded-lg bg-dark300 sm:w-[178px]'>
							{wallet.status === WalletStatus.CONNECTED ? (
								<>
									<div className={dropdownItemClassName} onClick={viewMyProfile}>
										{t('common:profile.view-profile')}
									</div>
									<div className={dropdownItemClassName} onClick={viewMyCollections}>
										{t('common:profile.my-nft-collections')}
									</div>
									<div className={dropdownItemClassName} onClick={disconnectWallet}>
										{t('common:profile.disconnect')}
									</div>
								</>
							) : (
								<>
									<div className={dropdownItemClassName} onClick={connectWallet}>
										{t('common:profile.connect')}
									</div>
								</>
							)}
						</div>
					</div>
					<div
						onClick={() => setExpanded(false)}
						className='fixed inset-0 z-header-popup-bg'
					/>
				</>
			)}
		</div>
	)
}
