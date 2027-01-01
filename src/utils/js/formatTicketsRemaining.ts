/** A raffle without a maximum sells any number of tickets. */
export function formatTicketsRemaining(
	remaining: number,
	maximum?: number | null,
): string {
	return maximum === null || maximum === undefined
		? 'Unlimited'
		: `${remaining} / ${maximum}`
}
