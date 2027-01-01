import { useConnectedWallet } from '@terra-money/wallet-kit'
import { getChainId } from 'utils/blockchain/terraUtils'

export const NO_WALLET = 'no-wallet'

/** Connected wallet address for the active chain, or `NO_WALLET`. */
const useAddress = () => {
	const connectedWallet = useConnectedWallet()
	const chainId = getChainId()

	if (!connectedWallet?.network) {
		return NO_WALLET
	}

	return connectedWallet.addresses[chainId] ?? NO_WALLET
}

export default useAddress
