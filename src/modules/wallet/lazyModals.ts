import { lazyModal } from 'components/dialogs/lazyModal'

export const ConnectWalletModal = lazyModal()(
	() => import('./ConnectWalletModal'),
)
