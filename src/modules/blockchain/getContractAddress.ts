import { getChainId } from 'modules/wallet/walletStore'
import { CONTRACT_ADDRESSES, CONTRACT_NAME } from './contractAddresses'

export const getContractAddress = (contractName: CONTRACT_NAME) =>
	CONTRACT_ADDRESSES[getChainId()][contractName]
