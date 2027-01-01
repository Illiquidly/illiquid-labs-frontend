import type { LCDClient } from '@terra-money/feather.js'
import type { ConnectResponse, WalletResponse } from '@terra-money/wallet-kit'

import type { ChainId, NetworkName } from 'types/common'
import { WalletStatus } from './walletStatus'

/** Parts of the wallet kit that only exist once its chunk has loaded. */
interface WalletKit {
	wallet: WalletResponse
	lcdClient: LCDClient
}

interface WalletState {
	status: WalletStatus
	connectedWallet?: ConnectResponse
	availableWallets: WalletResponse['availableWallets']
	/** True once something needs the kit. `WalletLoader` mounts it in response. */
	isKitRequested: boolean
}

const INITIAL_STATE: WalletState = {
	status: WalletStatus.INITIALIZING,
	availableWallets: [],
	isKitRequested: false,
}

let state = INITIAL_STATE
let kit: WalletKit | undefined
let resolveKitReady: (kit: WalletKit) => void
const kitReady = new Promise<WalletKit>(resolve => {
	resolveKitReady = resolve
})
const listeners = new Set<() => void>()

/**
 * Wallet state kept outside React, so the app can render, hydrate and fetch
 * without the wallet kit. On the server it always holds the initial state.
 */
export const walletStore = {
	subscribe: (listener: () => void) => {
		listeners.add(listener)

		return () => {
			listeners.delete(listener)
		}
	},
	getState: () => state,
	getServerState: () => INITIAL_STATE,
	setState: (changes: Partial<WalletState>) => {
		state = { ...state, ...changes }
		listeners.forEach(listener => listener())
	},
}

/** Called by the mounted kit on every change, so `getWalletKit` never returns stale handles. */
export const setWalletKit = (nextKit: WalletKit) => {
	kit = nextKit
	resolveKitReady(nextKit)
}

/** Loads the wallet kit if needed and resolves with its latest handles. */
export const getWalletKit = async (): Promise<WalletKit> => {
	if (!state.isKitRequested) {
		walletStore.setState({ isKitRequested: true })
	}

	await kitReady

	return kit as WalletKit
}

const TESTNET_CHAIN_ID = 'pisco-1'
const MAINNET_CHAIN_ID = 'phoenix-1'

export const selectNetworkName = ({
	connectedWallet,
}: WalletState): NetworkName => {
	if (connectedWallet?.network === 'testnet') {
		return 'testnet'
	}

	if (connectedWallet?.network === 'mainnet') {
		return 'mainnet'
	}

	// Custom networks report another name, so the available chains decide.
	const hasTestnetAddress =
		TESTNET_CHAIN_ID in (connectedWallet?.addresses ?? {})

	return hasTestnetAddress ? 'testnet' : 'mainnet'
}

/** Network of the connected wallet. In components use `useNetworkName`, which re-renders. */
export const getNetworkName = () => selectNetworkName(state)

export const getChainId = (): ChainId =>
	getNetworkName() === 'testnet' ? TESTNET_CHAIN_ID : MAINNET_CHAIN_ID
