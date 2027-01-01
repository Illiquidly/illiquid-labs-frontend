import { CHAIN_CURRENCIES, CHAIN_DENOMS } from 'constants/core'
import { getChainId } from 'modules/wallet/walletStore'

export const getDefaultChainDenom = () => CHAIN_DENOMS[getChainId()]

/** "Luna" → "uluna". */
export const getDenomForCurrency = (currency: string) => {
	if (!Object.values(CHAIN_CURRENCIES).includes(currency.toLowerCase())) {
		throw new Error(`Unsupported currency: ${currency.toUpperCase()}`)
	}

	return `u${currency.toLowerCase()}`
}

/** "uluna" → "luna". */
export const getCurrencyForDenom = (denom: string) => {
	if (!Object.values(CHAIN_DENOMS).includes(denom.toLowerCase())) {
		throw new Error(`Unsupported denom: ${denom.toUpperCase()}`)
	}

	return denom.substring(1).toLowerCase()
}
