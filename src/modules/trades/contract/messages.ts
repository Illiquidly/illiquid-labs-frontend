import { toBaseUnits } from 'modules/blockchain/amounts'
import { Coin } from 'modules/blockchain/assetTypes'
import { CONTRACT_NAME } from 'modules/blockchain/contractAddresses'
import { getDefaultChainDenom } from 'modules/blockchain/denoms'
import { getContractAddress } from 'modules/blockchain/getContractAddress'
import { ContractExecution } from 'modules/transactions/types'

export const getTradeContractAddress = () =>
	getContractAddress(CONTRACT_NAME.p2pTrade)

export const executeTradeContract = (message: object): ContractExecution => ({
	contractAddress: getTradeContractAddress(),
	message,
})

/** Adds LUNA to a trade or counter trade. `target` says which one. */
export const addLuna = (amountNative: string, target: object) => {
	const amount = toBaseUnits(amountNative)

	return {
		...executeTradeContract({
			add_asset: {
				...target,
				asset: { coin: { amount, denom: getDefaultChainDenom() } },
			},
		}),
		coins: { luna: amount },
	}
}

export const toTokensWanted = (tokens: Coin[] = []) =>
	tokens.map(({ amount, denom }) => ({ coin: { amount, denom } }))
