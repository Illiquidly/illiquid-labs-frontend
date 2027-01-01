import { useEffect, useEffectEvent } from 'react'

import { getTxResult } from 'modules/blockchain/getTxResult'
import { parseTxResult, TxAttributes } from 'modules/blockchain/parseTxResult'

const POLL_INTERVAL_MS = 2000

interface Callbacks {
	onSuccess: (attributes: TxAttributes) => void
	onFailure: (reason: string) => void
}

/** Polls a submitted transaction until it is in a block, then reports how it went. */
export const useTxResult = (
	txId: string | undefined,
	{ onSuccess, onFailure }: Callbacks,
) => {
	const handleSuccess = useEffectEvent(onSuccess)
	const handleFailure = useEffectEvent(onFailure)

	useEffect(() => {
		if (!txId) {
			return
		}

		let isActive = true

		const intervalId = window.setInterval(async () => {
			const txInfo = await getTxResult(txId)

			// A slow lookup can finish after an earlier one has already settled this.
			if (!isActive || !txInfo) {
				return
			}

			if (txInfo.code) {
				isActive = false
				handleFailure(txInfo.raw_log)
			} else if (txInfo.logs) {
				isActive = false
				handleSuccess(parseTxResult(txInfo))
			}

			if (!isActive) {
				window.clearInterval(intervalId)
			}
		}, POLL_INTERVAL_MS)

		return () => {
			isActive = false
			window.clearInterval(intervalId)
		}
	}, [txId])
}
