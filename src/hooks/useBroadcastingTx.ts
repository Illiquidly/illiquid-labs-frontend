import { useEffect, useState } from 'react'
import { TxReceipt } from 'services/blockchain/blockchain.interface'
import { parseTxResult } from 'utils/blockchain/parseTxResult'
import terraUtils from 'utils/blockchain/terraUtils'
import scrollToBottom from 'utils/react/scrollToBottom'

const TX_POLL_INTERVAL_MS = 2000

const INITIAL_LOADING = {
	send: false,
	broadcasting: false,
}

type BroadcastingTxResult = ReturnType<typeof parseTxResult>

/** Polls a submitted transaction until it lands or the lookup fails. */
export const useBroadcastingTx = (
	txId?: TxReceipt['txId'],
	onSuccessBroadcast?: (data: BroadcastingTxResult) => void,
	scrollAfterTx = false,
) => {
	const [loading, setLoading] = useState(INITIAL_LOADING)
	const [broadcasted, setBroadcasted] = useState(false)

	useEffect(() => {
		if (!txId) {
			return
		}

		setLoading({
			send: false,
			broadcasting: true,
		})
	}, [txId])

	useEffect(() => {
		if (!txId || !loading.broadcasting) {
			return
		}

		const intervalId = window.setInterval(async () => {
			try {
				const txResult = await terraUtils.getTxResult(txId)
				const hasLogs = Boolean(txResult?.logs)

				if (!hasLogs) {
					return
				}

				setLoading(INITIAL_LOADING)
				onSuccessBroadcast?.(parseTxResult(txResult))
				setBroadcasted(true)

				if (scrollAfterTx) {
					scrollToBottom()
				}
			} catch {
				setBroadcasted(true)
				setLoading(INITIAL_LOADING)

				if (scrollAfterTx) {
					scrollToBottom()
				}
			}
		}, TX_POLL_INTERVAL_MS)

		return () => {
			window.clearInterval(intervalId)
		}
	}, [txId, loading.broadcasting, onSuccessBroadcast, scrollAfterTx])

	return {
		loading,
		setLoading,
		broadcasted,
		setBroadcasted,
	}
}

export default useBroadcastingTx
