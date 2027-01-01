import { ContractExecution, TxReceipt } from 'modules/transactions/types'
import { WalletStatus } from 'modules/wallet/walletStatus'
import {
	getChainId,
	getWalletKit,
	walletStore,
} from 'modules/wallet/walletStore'
import { buildMessages } from './buildMessages'
import { getCurrencyForDenom, getDefaultChainDenom } from './denoms'
import { estimateTxFee } from './estimateTxFee'
import { getTransactionExplorer } from './getTransactionExplorer'

const getWalletAddress = () =>
	walletStore.getState().connectedWallet?.addresses[getChainId()] ?? ''

/** Signs and broadcasts contract executions as a single transaction. */
export const postManyTransactions = async (
	executions: ContractExecution[],
	memo?: string,
): Promise<TxReceipt> => {
	if (walletStore.getState().status !== WalletStatus.CONNECTED) {
		throw new Error('Connect a wallet to send transactions')
	}

	const sender = getWalletAddress()
	const msgs = await buildMessages(sender, executions)
	const fee = await estimateTxFee(sender, msgs)

	// Read the kit again: the user may have switched accounts while the fee was estimated.
	const { wallet } = await getWalletKit()
	const tx = await wallet.post({ chainID: getChainId(), msgs, memo, fee })
	const txId = tx?.txhash ?? ''

	return {
		txId,
		txFee: `< 0.2 ${getCurrencyForDenom(getDefaultChainDenom()).toUpperCase()}`,
		txTerraFinderUrl: getTransactionExplorer(txId),
	}
}

export const postTransaction = (execution: ContractExecution) =>
	postManyTransactions([execution])
