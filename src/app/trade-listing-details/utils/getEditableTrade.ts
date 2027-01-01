import { DEFAULT_TOKEN_NAME } from 'constants/core'
import { Trade } from 'modules/trades/api/tradesService'
import { LOOKING_FOR_TYPE } from 'modules/trades/constants'
import { TradeWishFormValues } from 'modules/trades/types'

/** Current wishes of a trade, as the values its edit form starts with. */
export const getEditableTrade = ({ tradeInfo }: Trade): TradeWishFormValues => {
	const { lookingFor = [], ownerComment } = tradeInfo.additionalInfo

	return {
		lookingForType: lookingFor.length
			? LOOKING_FOR_TYPE.SPECIFIC
			: LOOKING_FOR_TYPE.ANY,
		collections: lookingFor.flatMap(({ collectionAddress, collectionName }) =>
			collectionAddress
				? [{ label: collectionName ?? '', value: collectionAddress }]
				: [],
		),
		tokenAmount: lookingFor.find(({ amount }) => amount)?.amount ?? '',
		tokenName: DEFAULT_TOKEN_NAME,
		comment: ownerComment?.comment ?? '',
	}
}
