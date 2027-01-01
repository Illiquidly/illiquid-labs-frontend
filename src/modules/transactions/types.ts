/** One contract execution. A transaction can hold several. */
export interface ContractExecution {
	contractAddress: string
	message: object
	/** Funds sent along, in base units per currency. */
	coins?: { luna?: string }
}

/** What is known about a transaction as soon as it is submitted. */
export interface TxReceipt {
	txId: string
	txTerraFinderUrl: string // TODO: change this for IBC, to more generic name.
	txFee: string
}
