import { getChainId, getWalletKit } from 'modules/wallet/walletStore'
import { asyncAction } from 'utils/js/asyncAction'

/** Looks up a submitted transaction. Resolves with `undefined` until it lands in a block. */
export const getTxResult = async (txHash: string) => {
	const { lcdClient } = await getWalletKit()
	const [, response] = await asyncAction(
		lcdClient.tx.txInfo(txHash, getChainId()),
	)

	return response
}
