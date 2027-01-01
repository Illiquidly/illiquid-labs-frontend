import { openEditDialog } from 'modules/listings/details/openEditDialog'
import { Raffle } from 'modules/raffles/api/rafflesService'
import { RaffleDetailsStepSchema } from 'modules/raffles/raffleSchema'
import { RaffleTermsFields } from 'modules/raffles/RaffleTermsFields'
import { getEditableRaffle } from './utils/getEditableRaffle'

/** Import this file lazily: viewing a raffle doesn't need the form. */
export const openEditRaffleDialog = (raffle: Raffle) =>
	openEditDialog({
		schema: RaffleDetailsStepSchema,
		defaultValues: getEditableRaffle(raffle),
		children: <RaffleTermsFields />,
	})
