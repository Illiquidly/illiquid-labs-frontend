import { toBaseUnits } from 'modules/blockchain/amounts'
import { getDenomForCurrency } from 'modules/blockchain/denoms'
import { LOOKING_FOR_TYPE } from './constants'
import { TradeWishFormValues } from './types'

/** Turns the "looking for" fields of a form into what the trading contract expects. */
export const getTradeWishes = ({
	lookingForType,
	collections,
	tokenAmount,
	tokenName,
}: TradeWishFormValues) => {
	if (lookingForType === LOOKING_FOR_TYPE.ANY) {
		return { tokensWanted: [], nftsWanted: [] }
	}

	const amount = Number(tokenAmount)
	const tokensWanted = amount
		? [
				{
					amount: toBaseUnits(amount),
					denom: getDenomForCurrency(tokenName),
				},
			]
		: []

	return { tokensWanted, nftsWanted: collections.map(({ value }) => value) }
}
