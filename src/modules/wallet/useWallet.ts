import { useSyncExternalStore } from 'react'

import { getWalletKit, selectNetworkName, walletStore } from './walletStore'

const connect = async (walletId: string) => {
	const { wallet } = await getWalletKit()

	return wallet.connect(walletId)
}

const disconnect = async () => {
	const { wallet } = await getWalletKit()

	return wallet.disconnect()
}

const useWalletState = () =>
	useSyncExternalStore(
		walletStore.subscribe,
		walletStore.getState,
		walletStore.getServerState,
	)

/** Wallet status and actions. The actions load the wallet kit when first used. */
export const useWallet = () => {
	const { status, connectedWallet, availableWallets } = useWalletState()

	return { status, connectedWallet, availableWallets, connect, disconnect }
}

/** Network of the connected wallet, or mainnet. Re-renders when it changes. */
export const useNetworkName = () => selectNetworkName(useWalletState())
