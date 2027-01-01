import {
	CONNECTED_MENU_ITEMS,
	DISCONNECTED_MENU_ITEMS,
} from 'components/layout/header/profileMenuItems'
import { useNameService } from 'modules/profiles/useNameService'
import { NO_WALLET } from 'modules/wallet/constants'
import { useAddress } from 'modules/wallet/useAddress'
import { useWallet } from 'modules/wallet/useWallet'
import { WalletStatus } from 'modules/wallet/walletStatus'
import { getShortText } from 'utils/js/getShortText'
import { usePopup } from './usePopup'

const ADDRESS_LETTERS = 6

/** Name and picture of the connected wallet, and what its menu offers. */
export const useProfile = () => {
	const myAddress = useAddress()
	const { status, disconnect } = useWallet()
	const [profile] = useNameService([myAddress])
	const popup = usePopup()

	const menuItems =
		status === WalletStatus.CONNECTED
			? CONNECTED_MENU_ITEMS
			: DISCONNECTED_MENU_ITEMS

	return {
		imageUrl: profile?.image,
		name: profile?.publicName ?? profile?.name ?? 'Unnamed',
		addressLabel:
			myAddress === NO_WALLET
				? 'No Wallet'
				: getShortText(myAddress, ADDRESS_LETTERS),
		menu: {
			...popup,
			items: menuItems.map(({ label, onSelect }) => ({
				label,
				onClick: () => {
					popup.close()
					onSelect({ profile, disconnect })
				},
			})),
		},
	}
}
