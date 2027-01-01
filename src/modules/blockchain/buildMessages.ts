import { ContractExecution } from 'modules/transactions/types'
import { getDenomForCurrency } from './denoms'

/** Turns contract executions into the messages a wallet signs. */
export const buildMessages = async (
	sender: string,
	executions: ContractExecution[],
) => {
	// The Terra SDK is large, so it only loads once a transaction is being built.
	const { Coin, Coins, MsgExecuteContract } =
		await import('@terra-money/feather.js')

	return executions.map(({ contractAddress, message, coins = {} }) => {
		const funds = Object.entries(coins).map(([currency, amount]) =>
			Coin.fromData({ denom: getDenomForCurrency(currency), amount }),
		)

		return new MsgExecuteContract(
			sender,
			contractAddress,
			message,
			new Coins(funds),
		)
	})
}
