import { openModal } from 'components/dialogs/openModal'
import { MyNFTsModal } from 'modules/nfts/lazyModals'
import { ViewUserProfileModal } from 'modules/profiles/lazyModals'
import { NameServiceProfile } from 'modules/profiles/nameServiceContract'
import { ConnectWalletModal } from 'modules/wallet/lazyModals'

interface ProfileMenuContext {
	profile?: NameServiceProfile
	disconnect: () => void
}

interface ProfileMenuItem {
	label: string
	onSelect: (context: ProfileMenuContext) => void
}

export const CONNECTED_MENU_ITEMS: ProfileMenuItem[] = [
	{
		label: 'View Profile',
		onSelect: ({ profile }) => openModal(ViewUserProfileModal, { profile }),
	},
	{ label: 'My NFT Collections', onSelect: () => openModal(MyNFTsModal) },
	{ label: 'Disconnect', onSelect: ({ disconnect }) => disconnect() },
]

export const DISCONNECTED_MENU_ITEMS: ProfileMenuItem[] = [
	{ label: 'Connect', onSelect: () => openModal(ConnectWalletModal) },
]
