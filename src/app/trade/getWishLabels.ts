import { LOOKING_FOR_TYPE } from 'modules/trades/constants'
import { TradeWishFormValues } from 'modules/trades/types'

/** Names of the collections and the amount of tokens the owner asks for. Empty when any offer is fine. */
export const getWishLabels = ({
	lookingForType,
	collections,
	tokenAmount,
	tokenName,
}: TradeWishFormValues) => {
	if (lookingForType !== LOOKING_FOR_TYPE.SPECIFIC) {
		return []
	}

	const collectionNames = collections.map(({ label }) => label)

	return tokenAmount
		? [...collectionNames, `${tokenAmount} ${tokenName}`]
		: collectionNames
}
