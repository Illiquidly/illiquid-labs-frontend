import type { TxInfo } from '@terra-money/feather.js'

import { keysToCamel } from 'utils/js/keysToCamel'

/** Attributes emitted by a contract, such as the id of a new listing. */
export type TxAttributes = Record<string, string>

/**
 * Attributes of the last contract event. A transaction can run several contracts,
 * but the last one always reports the trade, raffle or loan id.
 */
export const parseTxResult = ({ logs = [] }: TxInfo) => {
	const lastContractEvent = logs
		.flatMap(log => log.events)
		.findLast(({ type }) => type === 'wasm')
	const attributes = lastContractEvent?.attributes ?? []

	return keysToCamel<TxAttributes>(
		Object.fromEntries(attributes.map(({ key, value }) => [key, value])),
	)
}
