import { TERRA_FINDER_URL } from 'constants/core'
import { getNetworkName } from 'modules/wallet/walletStore'

export const getTransactionExplorer = (txId: string) =>
	`${TERRA_FINDER_URL}/${getNetworkName()}/tx/${txId}`
