import type { InfoResponse } from '@terra-money/wallet-kit'
import { useEffect, useState, useSyncExternalStore } from 'react'

import { getDefaultNetworks } from './chains'
import { WalletStatus } from './walletStatus'
import { walletStore } from './walletStore'

/** Set by the wallet kit after a successful connect, so the session can be restored. */
const CONNECTED_WALLET_STORAGE_KEY = '__wallet_kit_connected_wallet'

const hasStoredWallet = () => {
	try {
		return Boolean(localStorage.getItem(CONNECTED_WALLET_STORAGE_KEY))
	} catch {
		// Storage can be blocked. Without it no session can be restored anyway.
		return false
	}
}

const getIsKitRequested = () => walletStore.getState().isKitRequested

/**
 * Chain configs to start the wallet kit with. `undefined` until the kit is needed:
 * to restore a previous session, or when something calls `getWalletKit`.
 */
export const useWalletKitNetworks = () => {
	const isKitRequested = useSyncExternalStore(
		walletStore.subscribe,
		getIsKitRequested,
		() => false,
	)
	const [networks, setNetworks] = useState<InfoResponse>()

	useEffect(() => {
		walletStore.setState(
			hasStoredWallet()
				? { isKitRequested: true }
				: { status: WalletStatus.NOT_CONNECTED },
		)
	}, [])

	useEffect(() => {
		if (!isKitRequested || networks) {
			return
		}

		getDefaultNetworks().then(setNetworks)
	}, [isKitRequested, networks])

	return networks
}
