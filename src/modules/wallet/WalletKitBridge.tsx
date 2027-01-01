'use client'

import TerraStationMobileWallet from '@terra-money/terra-station-mobile'
import { InfoResponse, WalletProvider } from '@terra-money/wallet-kit'
import { useState } from 'react'

import { WalletSync } from './WalletSync'

interface Props {
	defaultNetworks: InfoResponse
}

/** Mounts the Terra wallet kit. Lazy-loaded, because it pulls in the whole Terra SDK. */
export const WalletKitBridge = ({ defaultNetworks }: Props) => {
	const [extraWallets] = useState(() => [new TerraStationMobileWallet()])

	return (
		<WalletProvider defaultNetworks={defaultNetworks} extraWallets={extraWallets}>
			<WalletSync />
		</WalletProvider>
	)
}
