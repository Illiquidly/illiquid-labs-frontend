import { cache } from 'react'

import { LoansService } from 'modules/loans/api/loansService'
import { RafflesService } from 'modules/raffles/api/rafflesService'
import { TradesService } from 'modules/trades/api/tradesService'
import { NO_WALLET } from 'modules/wallet/constants'
import { NetworkName } from 'types/common'

const networkName: NetworkName = 'mainnet'

/** The server doesn't know the visitor's wallet, so it renders what visitors without one see. */
export const SERVER_VISITOR = { networkName, myAddress: NO_WALLET }

const ONE = { page: 1, limit: 1 }

/**
 * A listing that can't be loaded resolves with `undefined`. It may also just be too new
 * for the index, so the browser asks the backend again before calling it missing.
 */
const getFirst = async <T>(request: Promise<{ data: T[] }>) => {
	try {
		const { data } = await request

		return data.at(0)
	} catch {
		return undefined
	}
}

// Cached per request, because both the page and its metadata need the listing.
export const getTrade = cache((tradeId: string) =>
	getFirst(
		TradesService.getAllTrades(
			networkName,
			{ tradeIds: [tradeId], myAddress: NO_WALLET },
			ONE,
		),
	),
)

export const getLoan = cache((loanId: string, borrower: string) =>
	getFirst(
		LoansService.getAllLoans(
			networkName,
			{ loanIds: [loanId], borrowers: [borrower], myAddress: NO_WALLET },
			ONE,
		),
	),
)

export const getRaffle = cache((raffleId: string) =>
	getFirst(
		RafflesService.getAllRaffles(
			networkName,
			{ raffleIds: [raffleId], myAddress: NO_WALLET },
			ONE,
		),
	),
)
