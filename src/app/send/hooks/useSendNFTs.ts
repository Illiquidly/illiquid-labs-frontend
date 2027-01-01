import { Cw721Contract } from 'app/send/cw721Contract'
import { getTransfers } from 'app/send/getTransfers'
import { SendFormValues } from 'app/send/types'
import { useTransaction } from 'modules/transactions/useTransaction'
import { SenderService } from 'modules/transfers/senderService'
import { SEND_TYPE } from 'modules/transfers/sendTypes'
import { transferKeys } from 'modules/transfers/transferKeys'
import { useNetworkName } from 'modules/wallet/useWallet'

export const useSendNFTs = (sendType: SEND_TYPE) => {
	const networkName = useNetworkName()
	const runTransaction = useTransaction({
		sync: () => [SenderService.requestUpdate(networkName)],
		invalidates: () => [transferKeys.all],
	})

	return async (values: SendFormValues) => {
		const { txTerraFinderUrl } = await runTransaction({
			send: () =>
				Cw721Contract.transferTokens(
					getTransfers(sendType, values),
					// The memo starts with the type, which is how the transactions page tells them apart.
					`${sendType}:${values.memo}`,
				),
		})

		return { transactionUrl: txTerraFinderUrl }
	}
}
