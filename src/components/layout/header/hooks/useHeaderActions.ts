import { usePathname } from 'next/navigation'

import {
	CREATE_HREF_BY_PATH,
	EXIT_BY_PATH,
} from 'components/layout/header/pageActions'
import { useWallet } from 'modules/wallet/useWallet'
import { WalletStatus } from 'modules/wallet/walletStatus'

/** Links the header offers on the current page. */
export const useHeaderActions = () => {
	const path = usePathname().replace(/\/$/, '')
	const { status } = useWallet()
	const isConnected = status === WalletStatus.CONNECTED

	return {
		exit: EXIT_BY_PATH[path],
		createHref: isConnected ? CREATE_HREF_BY_PATH[path] : undefined,
	}
}
