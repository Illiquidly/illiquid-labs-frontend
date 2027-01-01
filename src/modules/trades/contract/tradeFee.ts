import { fromBaseUnits } from 'modules/blockchain/amounts'
import { Coin, Cw721Coin } from 'modules/blockchain/assetTypes'
import { CONTRACT_NAME } from 'modules/blockchain/contractAddresses'
import { getCurrencyForDenom } from 'modules/blockchain/denoms'
import { getContractAddress } from 'modules/blockchain/getContractAddress'
import { queryContract } from 'modules/blockchain/lcd'
import { postTransaction } from 'modules/blockchain/postTransaction'
import { ContractExecution } from 'modules/transactions/types'
import { keysToSnake } from 'utils/js/keysToSnake'

/** Fee quoted by the fee collector contract, in base units. */
interface FeeResponse {
	amount: string
	denom?: string
}

interface CounterAsset {
	cw721Coin?: Cw721Coin
	coin?: Coin
}

const DEFAULT_FEE_DENOM = 'uluna'

const getFeeContractAddress = () =>
	getContractAddress(CONTRACT_NAME.feeCollector)

const queryFee = async (query: object) => {
	const { amount, denom } = await queryContract<FeeResponse>(
		getFeeContractAddress(),
		query,
	)

	return { amount, currency: getCurrencyForDenom(denom ?? DEFAULT_FEE_DENOM) }
}

const queryUserFacingFee = async (query: object) => {
	const { amount, currency } = await queryFee(query)

	return { amount: fromBaseUnits(amount), currency }
}

/** Pays the platform fee, which releases the assets of an accepted trade. */
export const payFeeAndWithdraw = async (
	tradeId: number,
	counterId?: number,
): Promise<ContractExecution> => {
	// `JSON.stringify` leaves the counter id out when there is none.
	const { amount, currency } = await queryFee({
		fee: { trade_id: tradeId, counter_id: counterId },
	})
	const hasFee = Number.parseInt(amount, 10) > 0

	return {
		contractAddress: getFeeContractAddress(),
		message: { pay_fee_and_withdraw: { trade_id: tradeId } },
		coins: hasFee ? { [currency]: amount } : {},
	}
}

export const withdrawAcceptedTrade = async (tradeId: number) =>
	postTransaction(await payFeeAndWithdraw(tradeId))

interface AcceptedTrade {
	tradeId: number
	counterId: number
}

export const getAcceptedTradeFee = async ({
	tradeId,
	counterId,
}: AcceptedTrade) =>
	queryUserFacingFee({ fee: { trade_id: tradeId, counter_id: counterId } })

interface FeeSimulation {
	tradeId: number
	counterAssets: CounterAsset[]
}

/** Fee the trade would cost if a counter offer with these assets were accepted. */
export const simulateTradeFee = async ({
	tradeId,
	counterAssets,
}: FeeSimulation) =>
	queryUserFacingFee({
		simulate_fee: {
			trade_id: tradeId,
			counter_assets: counterAssets.map(({ cw721Coin, coin }) => ({
				cw721_coin: keysToSnake(cw721Coin),
				coin: keysToSnake(coin),
			})),
		},
	})
