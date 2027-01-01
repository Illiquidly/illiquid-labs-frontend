import { useMutation, useQueryClient } from '@tanstack/react-query'
import { FAVORITES_LOANS } from 'constants/useQueryKeys'
import useAddress from 'hooks/useAddress'
import {
	FavoriteLoanResponse,
	FavoriteLoansService,
} from 'services/api/favoriteLoansService'
import { getNetworkName } from 'utils/blockchain/terraUtils'

/** Adds or removes a favorite loan and updates the favorites cache. */
export default function useFavoriteLoanMutations() {
	const networkName = getNetworkName()
	const myAddress = useAddress()
	const queryClient = useQueryClient()

	const updateFavoriteLoanState = (data: FavoriteLoanResponse) =>
		queryClient.setQueryData(
			[FAVORITES_LOANS, networkName, myAddress],
			(old: FavoriteLoanResponse[] | undefined) => [
				...(old ?? []).filter(favorite => favorite.id !== data.id),
				data,
			],
		)

	const { mutate: addFavoriteLoan } = useMutation({
		mutationFn: FavoriteLoansService.addFavoriteLoan,
		onSuccess: updateFavoriteLoanState,
	})

	const { mutate: removeFavoriteLoan } = useMutation({
		mutationFn: FavoriteLoansService.removeFavoriteLoan,
		onSuccess: updateFavoriteLoanState,
	})

	const toggleFavoriteLoan = (
		loanId: string | number,
		borrower: string,
		liked: boolean,
	) => {
		const mutate = liked ? removeFavoriteLoan : addFavoriteLoan

		mutate({
			network: networkName,
			loanId: [Number(loanId)],
			borrower,
			user: myAddress,
		})
	}

	return {
		addFavoriteLoan,
		removeFavoriteLoan,
		toggleFavoriteLoan,
	}
}
