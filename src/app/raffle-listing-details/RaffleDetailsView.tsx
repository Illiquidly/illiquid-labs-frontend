'use client'

import { useQuery } from '@tanstack/react-query'

import { RAFFLE_LISTINGS } from 'constants/routes'
import { LISTING_REFETCH_INTERVAL_MS } from 'modules/listings/constants'
import { getRaffleListing } from 'modules/listings/details/listing'
import { ListingDetails } from 'modules/listings/details/ListingDetails'
import { ListingDetailsStatus } from 'modules/listings/details/ListingDetailsStatus'
import { MainActionButton } from 'modules/listings/details/MainActionButton'
import { Raffle } from 'modules/raffles/api/rafflesService'
import { RaffleParticipantsTable } from 'modules/raffles/participants/RaffleParticipantsTable'
import { RaffleCard } from 'modules/raffles/RaffleCard'
import { raffleQueryOptions } from 'modules/raffles/raffleQueryOptions'
import { useNetworkName } from 'modules/wallet/useWallet'
import { OPEN_RAFFLE_STATES } from './constants'
import { useRaffleActions } from './hooks/useRaffleActions'
import { RaffleStats } from './RaffleStats'
import { getSimilarRafflesQuery } from './utils/getSimilarRafflesQuery'

interface RaffleDetailsProps {
	raffle: Raffle
	/** Shows the button that supplies the random number a closed raffle is waiting for. */
	isRandomnessProvider: boolean
}

const RaffleDetails = ({
	raffle,
	isRandomnessProvider,
}: RaffleDetailsProps) => {
	const actions = useRaffleActions(raffle)
	const { canBuyTickets, canDraw, canProvideRandomness } = actions.permissions

	return (
		<ListingDetails
			listing={getRaffleListing(raffle)}
			listedLabel='Listed:'
			isAvailable={OPEN_RAFFLE_STATES.includes(raffle.raffleInfo.state)}
			listingsHref={RAFFLE_LISTINGS}
			ownerActions={actions}
			activity={{
				title: 'Participants',
				table: <RaffleParticipantsTable raffle={raffle} />,
			}}
			similarListings={{
				title: 'Raffles You Might Like',
				getQuery: request => getSimilarRafflesQuery(raffle.raffleId, request),
				Card: RaffleCard,
			}}
		>
			<RaffleStats raffle={raffle} />
			<MainActionButton
				actions={[
					{
						label: 'Buy Raffle Ticket',
						isAllowed: canBuyTickets,
						onClick: actions.buyTickets,
					},
					{
						label: 'Draw Raffle Ticket',
						isAllowed: canDraw,
						onClick: actions.draw,
					},
					{
						label: 'Provide Randomness',
						isAllowed: canProvideRandomness && isRandomnessProvider,
						onClick: actions.provideRandomness,
					},
				]}
			/>
		</ListingDetails>
	)
}

interface Props {
	raffleId: string
	isRandomnessProvider: boolean
}

export const RaffleDetailsView = ({
	raffleId,
	isRandomnessProvider,
}: Props) => {
	const networkName = useNetworkName()
	const { data: raffle, isLoading } = useQuery({
		...raffleQueryOptions(networkName, raffleId),
		refetchInterval: LISTING_REFETCH_INTERVAL_MS,
	})

	if (!raffle?.raffleInfo) {
		return <ListingDetailsStatus isLoading={isLoading} />
	}

	return (
		<RaffleDetails raffle={raffle} isRandomnessProvider={isRandomnessProvider} />
	)
}
