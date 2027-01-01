import { LoansService } from 'modules/loans/api/loansService'
import { loanKeys } from 'modules/loans/loanKeys'
import { RafflesService } from 'modules/raffles/api/rafflesService'
import { raffleKeys } from 'modules/raffles/raffleKeys'
import { TradesService } from 'modules/trades/api/tradesService'
import { tradeKeys } from 'modules/trades/tradeKeys'
import { ACTIVITY_TYPE } from './constants'
import { OffersRequest } from './useOffers'

/** Trades with counter offers the user received, or that the user countered. */
export const getTradesWithOffersQuery = (
	activityType: ACTIVITY_TYPE,
	request: OffersRequest,
) => {
	const { networkName, pagination, ...filters } = request
	const activityFilters =
		activityType === ACTIVITY_TYPE.INCOMING
			? { owners: [filters.myAddress], hasCounterTrades: true }
			: { counteredBy: [filters.myAddress] }

	return {
		queryKey: tradeKeys.withOffers(activityType, request),
		queryFn: () =>
			TradesService.getAllTrades(
				networkName,
				{ ...filters, ...activityFilters },
				pagination,
			),
	}
}

/** Loans with offers the user received, or that the user offered to fund. */
export const getLoansWithOffersQuery = (
	activityType: ACTIVITY_TYPE,
	request: OffersRequest,
) => {
	const { networkName, pagination, ...filters } = request
	const activityFilters =
		activityType === ACTIVITY_TYPE.INCOMING
			? { borrowers: [filters.myAddress], hasOffers: true }
			: { lenders: [filters.myAddress] }

	return {
		queryKey: loanKeys.withOffers(activityType, request),
		queryFn: () =>
			LoansService.getAllLoans(
				networkName,
				{ ...filters, ...activityFilters },
				pagination,
			),
	}
}

/** Raffles with participants the user created, or that the user joined. */
export const getRafflesWithParticipantsQuery = (
	activityType: ACTIVITY_TYPE,
	request: OffersRequest,
) => {
	const { networkName, pagination, ...filters } = request
	const activityFilters =
		activityType === ACTIVITY_TYPE.INCOMING
			? { owners: [filters.myAddress], hasParticipants: true }
			: { participatedBy: [filters.myAddress] }

	return {
		queryKey: raffleKeys.withParticipants(activityType, request),
		queryFn: () =>
			RafflesService.getAllRaffles(
				networkName,
				{ ...filters, ...activityFilters },
				pagination,
				'DESC',
			),
	}
}
