import { openModal } from 'components/dialogs/openModal'
import { Button } from 'components/ui/button/Button'
import { LinkButton } from 'components/ui/LinkButton'
import { ConnectWalletModal } from 'modules/wallet/lazyModals'
import { useWallet } from 'modules/wallet/useWallet'
import { WalletStatus } from 'modules/wallet/walletStatus'

interface Props {
	href: string
	label: string
}

/** Link for connected visitors, and a connect button for everyone else. */
export const WalletAction = ({ href, label }: Props) => {
	const { status } = useWallet()

	if (status === WalletStatus.CONNECTED) {
		return (
			<LinkButton href={href} variant='gradient' size='large'>
				{label}
			</LinkButton>
		)
	}

	return (
		<Button
			variant='gradient'
			size='large'
			// Keeps its space while a previous session is being restored.
			className={status === WalletStatus.INITIALIZING ? 'invisible' : undefined}
			onClick={() => openModal(ConnectWalletModal)}
		>
			Connect Wallet
		</Button>
	)
}
