import { NO_WALLET } from './constants'
import { useWallet } from './useWallet'
import { getChainId } from './walletStore'

/** Connected wallet address on the active chain, or `NO_WALLET`. */
export const useAddress = () => {
	const { connectedWallet } = useWallet()

	if (!connectedWallet?.network) {
		return NO_WALLET
	}

	return connectedWallet.addresses[getChainId()] ?? NO_WALLET
}
