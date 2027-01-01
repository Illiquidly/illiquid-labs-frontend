'use client'

import { LCDClient } from '@terra-money/feather.js'
import { useConnectedWallet, useWallet } from '@terra-money/wallet-kit'
import { useEffect, useMemo } from 'react'

import { withWorkingNodes } from './chains'
import { WalletStatus } from './walletStatus'
import { setWalletKit, walletStore } from './walletStore'

/** Copies the wallet kit's React state into `walletStore`. Renders nothing. */
export const WalletSync = () => {
	const wallet = useWallet()
	const connectedWallet = useConnectedWallet()
	const { status, network, availableWallets } = wallet

	const lcdClient = useMemo(
		() => new LCDClient(withWorkingNodes(network)),
		[network],
	)

	useEffect(() => {
		// Post and sign close over the current wallet, so the handle is refreshed on every render.
		setWalletKit({ wallet, lcdClient })
	})

	useEffect(() => {
		walletStore.setState({
			// The kit's enum has the same values.
			status: status as WalletStatus,
			connectedWallet,
			availableWallets,
		})
		// `availableWallets` is a new array on every render; it only changes along with these.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [status, connectedWallet])

	return null
}
