import { BLOCKS_PER_DAY } from 'constants/core'
import { toBaseUnits } from 'modules/blockchain/amounts'
import { CONTRACT_NAME } from 'modules/blockchain/contractAddresses'
import { getDefaultChainDenom } from 'modules/blockchain/denoms'
import { getContractAddress } from 'modules/blockchain/getContractAddress'
import { ContractExecution } from 'modules/transactions/types'

export const getLoanContractAddress = () =>
	getContractAddress(CONTRACT_NAME.loan)

export const executeLoanContract = (
	message: object,
	coins?: ContractExecution['coins'],
): ContractExecution => ({
	contractAddress: getLoanContractAddress(),
	message,
	coins,
})

/** The contract takes the interest as an amount instead of a rate. */
export const toLoanTerms = (
	durationInDays: number | string,
	interestRate: number | string,
	amountNative: number | string,
) => ({
	duration_in_blocks: Number(durationInDays) * BLOCKS_PER_DAY,
	interest: toBaseUnits((Number(amountNative) * Number(interestRate)) / 100),
	principle: {
		amount: toBaseUnits(amountNative),
		denom: getDefaultChainDenom(),
	},
})
