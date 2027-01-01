import { NFT } from 'modules/nfts/types'
import { SendTransaction } from 'modules/transfers/senderService'
import { groupBy } from 'utils/js/collections'

export interface Transfer {
	key: string
	recipient: string
	txHash: string
	date: string
	/** What the sender typed. */
	comment: string
	nfts: NFT[]
}

/** One transaction can send to many wallets. The table has a row for each of them. */
export const getTransfers = (transactions: SendTransaction[]): Transfer[] =>
	transactions.flatMap(({ txHash, date, memo, sentAssets }) => {
		const assetsByRecipient = groupBy(sentAssets, ({ recipient }) => recipient)

		return Object.entries(assetsByRecipient).map(([recipient, assets]) => ({
			key: `${recipient}_${txHash}`,
			recipient,
			txHash,
			date,
			// The memo is "<type>:<comment>".
			comment: memo.slice(memo.indexOf(':') + 1),
			nfts: assets.map(({ cw721Token }) => cw721Token),
		}))
	})
