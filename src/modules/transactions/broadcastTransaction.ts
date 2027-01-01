import { openModal } from 'components/dialogs/openModal'
import { noop } from 'utils/js/noop'
import { TxBroadcastingModal } from './lazyModals'
import { TxReceipt } from './types'

/**
 * Shows the progress of a transaction and resolves once it is in a block, with the
 * receipt and the attributes the contract emitted. Stays pending if the user closes
 * the dialog, so nothing after it runs.
 */
export const broadcastTransaction = <Attributes = object>(
	transaction: Promise<TxReceipt>,
) => {
	// The dialog reports failures, but it may still be loading when one happens.
	transaction.catch(noop)

	return openModal(TxBroadcastingModal, { transaction }) as Promise<
		TxReceipt & Attributes
	>
}
