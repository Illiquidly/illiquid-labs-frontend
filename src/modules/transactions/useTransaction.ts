import { QueryKey, useMutation, useQueryClient } from '@tanstack/react-query'

import { broadcastTransaction } from './broadcastTransaction'
import { TxReceipt } from './types'

interface Options<Target> {
	/** Requests that make the backend re-read from chain what the transaction changed. */
	sync: (target: Target) => Promise<unknown>[]
	/** Keys of the queries that show what the transaction changed. */
	invalidates: (target: Target) => QueryKey[]
}

type Variables<Target> = Partial<Target> & {
	/** Asks the wallet to sign, and submits the transaction. */
	send: () => Promise<TxReceipt>
}

/**
 * Sends a transaction and shows its progress. Resolves once it is in a block.
 *
 * `Target` names what it changed, such as a trade id. Pass what is known beforehand; the
 * rest, such as the id of a new trade, is taken from what the contract reports.
 */
export const useTransaction = <Target extends object>({
	sync,
	invalidates,
}: Options<Target>) => {
	const queryClient = useQueryClient()

	const refresh = async (target: Target) => {
		// The backend also follows the chain by itself, so a failure only means a short delay.
		await Promise.allSettled(sync(target))

		for (const queryKey of invalidates(target)) {
			queryClient.invalidateQueries({ queryKey })
		}
	}

	const { mutateAsync } = useMutation({
		mutationFn: async ({ send, ...target }: Variables<Target>) => {
			const receipt = await broadcastTransaction(send())

			return { ...receipt, ...target } as TxReceipt & Target
		},
		onSuccess: target => {
			// Not awaited, so a slow backend doesn't hold up the dialog that follows.
			void refresh(target)
		},
	})

	return mutateAsync
}
