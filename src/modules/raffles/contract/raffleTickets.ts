import { toBaseUnits } from 'modules/blockchain/amounts'
import { HumanCw20Coin } from 'modules/blockchain/assetTypes'
import { getDefaultChainDenom } from 'modules/blockchain/denoms'
import { postManyTransactions } from 'modules/blockchain/postTransaction'
import { executeRaffleContract, getRaffleContractAddress } from './messages'

/** Lets the raffle contract take the price of the tickets, and says what to take. */
const payWithCw20 = (
	{ address, amount: ticketPrice }: HumanCw20Coin,
	ticketNumber: number,
) => {
	const amount = toBaseUnits((Number(ticketPrice) * ticketNumber).toFixed(6))

	return {
		allowance: {
			contractAddress: address,
			message: {
				increase_allowance: { spender: getRaffleContractAddress(), amount },
			},
		},
		sentAsset: { cw20_coin: { amount, address } },
	}
}

/** `rawAmount` is the price of one ticket in base units. */
export const purchaseRaffleTickets = async (
	raffleId: number,
	ticketNumber: number,
	rawAmount: string,
	cw20Coin?: HumanCw20Coin,
) => {
	const cw20Payment = cw20Coin && payWithCw20(cw20Coin, ticketNumber)
	const lunaAmount = rawAmount && String(Number(rawAmount) * ticketNumber)

	return postManyTransactions([
		...(cw20Payment ? [cw20Payment.allowance] : []),
		executeRaffleContract(
			{
				buy_ticket: {
					raffle_id: raffleId,
					ticket_number: ticketNumber,
					sent_assets: {
						...cw20Payment?.sentAsset,
						...(lunaAmount
							? { coin: { amount: lunaAmount, denom: getDefaultChainDenom() } }
							: {}),
					},
				},
			},
			lunaAmount ? { luna: lunaAmount } : undefined,
		),
	])
}
