/** Mirrors the wallet kit's status values without importing the kit itself. */
export const WalletStatus = {
	NOT_CONNECTED: 'NOT_CONNECTED',
	INITIALIZING: 'INITIALIZING',
	CONNECTED: 'CONNECTED',
} as const

export type WalletStatus = (typeof WalletStatus)[keyof typeof WalletStatus]
