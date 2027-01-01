import { useModal } from '@ebay/nice-modal-react'
import { useEffect } from 'react'

import { useWallet } from './useWallet'
import { getWalletKit } from './walletStore'

/** WalletConnect needs Web Crypto, which browsers expose only on HTTPS or localhost. */
const canUseWalletCrypto = () =>
	window.isSecureContext && Boolean(window.crypto?.subtle)

/** Wallets the visitor can connect. Using it is what loads the wallet kit for new visitors. */
export const useConnectWallet = () => {
	const modal = useModal()
	const { connect, availableWallets } = useWallet()

	useEffect(() => {
		getWalletKit()
	}, [])

	const connectWallet = (walletId: string) => {
		connect(walletId)
		modal.remove()
	}

	return {
		availableWallets,
		hasWalletCrypto: canUseWalletCrypto(),
		connectWallet,
	}
}
