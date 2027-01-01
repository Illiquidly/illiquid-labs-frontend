import NiceModal from '@ebay/nice-modal-react'

import { DialogFrame } from 'components/dialogs/DialogFrame'
import { BlueWarning } from 'components/ui/BlueWarning'
import { Button } from 'components/ui/button/Button'
import { Loader } from 'components/ui/loader/Loader'
import { useConnectWallet } from './useConnectWallet'

/** Lists the supported wallets. */
const ConnectWalletModal = NiceModal.create(() => {
	const { availableWallets, hasWalletCrypto, connectWallet } = useConnectWallet()

	return (
		<DialogFrame variant='account' title='Connect Wallet'>
			<div className='flex min-h-[126px] flex-col justify-center gap-2.5 rounded-lg bg-dark400 p-4'>
				{!hasWalletCrypto && (
					<BlueWarning className='px-3 leading-6'>
						Open this app on localhost or HTTPS to connect a wallet.
					</BlueWarning>
				)}
				{!availableWallets.length && <Loader size={16} />}
				{availableWallets.map(({ id, name, isInstalled }) => (
					<Button
						key={id}
						variant='primary'
						disabled={!isInstalled || !hasWalletCrypto}
						onClick={() => connectWallet(id)}
					>
						Connect {name}
					</Button>
				))}
			</div>
		</DialogFrame>
	)
})

export default ConnectWalletModal
