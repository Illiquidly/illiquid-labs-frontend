import { drawRaffle, provideRandomness } from './raffleDraw'
import {
	cancelRaffleListing,
	createRaffleListing,
	modifyRaffleListing,
} from './raffleListing'
import { purchaseRaffleTickets } from './raffleTickets'

export const RafflesContract = {
	createRaffleListing,
	modifyRaffleListing,
	cancelRaffleListing,
	purchaseRaffleTickets,
	provideRandomness,
	drawRaffle,
}
