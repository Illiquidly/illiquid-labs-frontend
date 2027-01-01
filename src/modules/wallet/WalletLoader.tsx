'use client'

import dynamic from 'next/dynamic'

import { useWalletKitNetworks } from './useWalletKitNetworks'

const WalletKitBridge = dynamic(
	() => import('./WalletKitBridge').then(module => module.WalletKitBridge),
	{ ssr: false },
)

/** Loads the wallet kit only when it is needed. Other visitors never download it. */
export const WalletLoader = () => {
	const networks = useWalletKitNetworks()

	if (!networks) {
		return null
	}

	return <WalletKitBridge defaultNetworks={networks} />
}
