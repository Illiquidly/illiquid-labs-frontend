import { CONTRACT_NAME } from 'modules/blockchain/contractAddresses'
import { getContractAddress } from 'modules/blockchain/getContractAddress'
import { ContractExecution } from 'modules/transactions/types'

export const getRaffleContractAddress = () =>
	getContractAddress(CONTRACT_NAME.raffle)

export const executeRaffleContract = (
	message: object,
	coins?: ContractExecution['coins'],
): ContractExecution => ({
	contractAddress: getRaffleContractAddress(),
	message,
	coins,
})
