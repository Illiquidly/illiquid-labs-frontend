import { AxiosError } from 'axios'
import { amountConverter } from './terraUtils'

const ACCOUNT_NOT_FOUND = /^account (terra1[0-9a-z]+) not found$/i

// TODO: this can be written cleaner, but okay for now.
const processErrorMessage = message => {
	const missingAccount = message.trim().match(ACCOUNT_NOT_FOUND)
	if (missingAccount) {
		return `This wallet has no Terra account yet. Deposit LUNA to ${missingAccount[1]}, then try again.`
	}

	const coins = [...message.matchAll(/(\s+)([0-9]+)(u[a-zA-Z]+)/g)]
	let processedMessage = message
	coins.forEach(([toReplace, , amount, denom]) => {
		processedMessage = processedMessage.replace(
			toReplace,
			` ${Number(
				amountConverter.default.blockchainValueToUserFacing(amount),
			).toFixed(3)} ${denom.substring(1)}`,
		)
	})

	return processedMessage
}

function parseTxError(error: AxiosError<{ message?: string }>) {
	if (error?.response?.data?.message) {
		return processErrorMessage(error.response.data.message)
	}

	return `Unknown Error: ${
		error instanceof Error ? error.message : String(error)
	}`
}

export default parseTxError
