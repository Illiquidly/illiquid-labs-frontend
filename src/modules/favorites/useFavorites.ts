import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { openModal } from 'components/dialogs/openModal'
import { loanKeys } from 'modules/loans/loanKeys'
import { raffleKeys } from 'modules/raffles/raffleKeys'
import { tradeKeys } from 'modules/trades/tradeKeys'
import { NO_WALLET } from 'modules/wallet/constants'
import { ConnectWalletModal } from 'modules/wallet/lazyModals'
import { useAddress } from 'modules/wallet/useAddress'
import { useNetworkName } from 'modules/wallet/useWallet'
import { favoriteKeys } from './favoriteKeys'
import {
	FavoriteListingType,
	Favorites,
	FavoritesService,
	UpdateFavoriteRequest,
} from './favoritesService'

interface FavoriteListing {
	/** Backend id of the listing, which is what favorites are stored under. */
	id: number
	/** On-chain id of the trade, loan or raffle. */
	listingId: string | number
	borrower?: string
}

const LIST_KEY_BY_LISTING_TYPE = {
	trade: tradeKeys.lists(),
	loan: loanKeys.lists(),
	raffle: raffleKeys.lists(),
}

/** Favorites of the connected wallet for one listing type, with a toggle. */
export const useFavorites = (listingType: FavoriteListingType) => {
	const networkName = useNetworkName()
	const user = useAddress()
	const queryClient = useQueryClient()
	const hasWallet = user !== NO_WALLET
	const queryKey = favoriteKeys.list(listingType, networkName, user)

	const { data: favorites = [] } = useQuery({
		queryKey,
		queryFn: () => FavoritesService.getFavorites(listingType, networkName, user),
		enabled: hasWallet,
	})

	const { mutate } = useMutation({
		mutationFn: (request: UpdateFavoriteRequest) =>
			FavoritesService.updateFavorite(listingType, request),
		onSuccess: (updated: Favorites) => {
			queryClient.setQueryData<Favorites[]>(queryKey, (previous = []) => [
				...previous.filter(({ id }) => id !== updated.id),
				updated,
			])
			// Lists can be filtered by favorites. The one on screen stays as it is, so nothing jumps.
			queryClient.invalidateQueries({
				queryKey: LIST_KEY_BY_LISTING_TYPE[listingType],
				refetchType: 'none',
			})
		},
	})

	const isFavorite = (id?: number) =>
		favorites.some(favorite =>
			favorite[`${listingType}s` as const]?.some(listing => listing.id === id),
		)

	const toggleFavorite = ({ id, listingId, borrower }: FavoriteListing) => {
		if (!hasWallet) {
			openModal(ConnectWalletModal)
			return
		}

		mutate({
			action: isFavorite(id) ? 'remove' : 'add',
			network: networkName,
			user,
			listingId,
			borrower,
		})
	}

	return { isFavorite, toggleFavorite }
}
