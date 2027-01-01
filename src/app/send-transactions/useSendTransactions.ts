import { useState } from 'react'

import { paginatedQueryOptions } from 'hooks/query/paginatedQueryOptions'
import { usePaginatedQuery } from 'hooks/query/usePaginatedQuery'
import { useRowsWithProfile } from 'modules/profiles/useRowsWithProfile'
import { SenderService } from 'modules/transfers/senderService'
import { transferKeys } from 'modules/transfers/transferKeys'
import { NO_WALLET } from 'modules/wallet/constants'
import { useAddress } from 'modules/wallet/useAddress'
import { useNetworkName } from 'modules/wallet/useWallet'
import { ALL_SEND_TYPES } from './constants'
import { getTransfers } from './getTransfers'

const PAGE_SIZE = 5

/** Transfers the connected wallet sent, filterable by the tool that sent them. */
export const useSendTransactions = () => {
	const networkName = useNetworkName()
	const myAddress = useAddress()
	const [sendType, setSendType] = useState<string>(ALL_SEND_TYPES)

	const transactions = usePaginatedQuery(
		paginatedQueryOptions({
			queryKey: transferKeys.list({ networkName, sendType, myAddress }),
			queryFn: page =>
				SenderService.getAllTransactions(
					networkName,
					{
						senders: [myAddress],
						memo: sendType === ALL_SEND_TYPES ? undefined : sendType,
					},
					{ limit: PAGE_SIZE, page },
				),
			enabled: myAddress !== NO_WALLET,
		}),
	)
	const rows = useRowsWithProfile(
		getTransfers(transactions.items),
		({ recipient }) => recipient,
	)

	return { sendType, setSendType, transactions, rows }
}
