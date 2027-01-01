import { fromBaseUnits } from './amounts'

/** Turns base units such as " 1500000uluna" into " 1.500 luna". */
const formatCoins = (message: string) =>
	message.replace(
		/\s+([0-9]+)u([a-zA-Z]+)/g,
		(_match, amount: string, currency: string) =>
			` ${fromBaseUnits(amount).toFixed(3)} ${currency}`,
	)

const ACCOUNT_NOT_FOUND = /^account (terra1[0-9a-z]+) not found$/i

const explain = (message: string) => {
	const missingAccount = message.trim().match(ACCOUNT_NOT_FOUND)

	if (missingAccount) {
		return `This wallet has no Terra account yet. Deposit LUNA to ${missingAccount[1]}, then try again.`
	}

	return formatCoins(message)
}

/** Readable reason for a failed transaction. Chain errors carry it in the response body. */
export const parseTxError = (error: unknown) => {
	const { response } = error as {
		response?: { data?: { message?: string } }
	}

	if (response?.data?.message) {
		return explain(response.data.message)
	}

	return `Unknown Error: ${error instanceof Error ? error.message : String(error)}`
}
