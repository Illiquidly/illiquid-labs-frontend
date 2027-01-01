import type { Msg } from '@terra-money/feather.js'

import { getChainId, getWalletKit } from 'modules/wallet/walletStore'

const GAS_TOKEN = 'uluna'
const GAS_ADJUSTMENT = 1.4

/** Fee for a transaction, payable in LUNA. */
export const estimateTxFee = async (sender: string, msgs: Msg[]) => {
	const { Fee } = await import('@terra-money/feather.js')
	const { lcdClient } = await getWalletKit()
	const account = await lcdClient.auth.accountInfo(sender)

	const fee = await lcdClient.tx.estimateFee(
		[
			{
				sequenceNumber: account.getSequenceNumber(),
				publicKey: account.getPublicKey(),
			},
		],
		{
			chainID: getChainId(),
			msgs,
			gasAdjustment: GAS_ADJUSTMENT,
			memo: 'estimate fee',
		},
	)

	// The estimate lists every accepted gas token, but the wallet may only pay in one.
	return new Fee(
		fee.gas_limit,
		fee.amount.filter(({ denom }) => denom === GAS_TOKEN),
		fee.payer,
		fee.granter,
	)
}
