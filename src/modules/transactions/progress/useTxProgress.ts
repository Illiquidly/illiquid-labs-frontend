import { useModal } from '@ebay/nice-modal-react'
import { useEffect, useState } from 'react'

import { parseTxError } from 'modules/blockchain/parseTxError'
import { TxReceipt } from 'modules/transactions/types'
import { useTxResult } from './useTxResult'

/**
 * Follows a transaction from signing until it is in a block, then resolves the dialog.
 * There is no receipt until the user has signed.
 */
export const useTxProgress = (transaction: Promise<TxReceipt>) => {
	const modal = useModal()
	const [receipt, setReceipt] = useState<TxReceipt>()
	const [failureReason, setFailureReason] = useState<string>()

	useEffect(() => {
		transaction
			.then(setReceipt)
			.catch(error => setFailureReason(parseTxError(error)))
	}, [transaction])

	useTxResult(receipt?.txId, {
		onSuccess: attributes => {
			modal.resolve({ ...attributes, ...receipt })
			modal.remove()
		},
		onFailure: setFailureReason,
	})

	return { receipt, failureReason }
}
