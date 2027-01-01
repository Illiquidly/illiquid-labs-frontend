import NiceModal, { useModal } from '@ebay/nice-modal-react'
import { useWallet } from '@terra-money/wallet-kit'
import { BlueWarning, Button, Modal } from 'components/ui'
import { ModalCloseIcon } from 'assets/icons/modal'
import { ModalLayoutContainer } from 'components/layout'
import {
	CompactModalBody,
	CompactModalCloseButton,
	CompactModalContainer,
	CompactModalContent,
	CompactModalHeader,
} from '../common'

/** WalletConnect needs Web Crypto, which browsers expose only on HTTPS or localhost. */
const canUseWalletCrypto = () =>
	typeof window !== 'undefined' &&
	window.isSecureContext &&
	Boolean(window.crypto?.subtle)

export const ConnectWalletModal = NiceModal.create(() => {
	const { connect, availableWallets } = useWallet()

	const modal = useModal()
	const walletCryptoAvailable = canUseWalletCrypto()

	return (
		<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
			<CompactModalContainer>
				<ModalLayoutContainer>
					<CompactModalContent>
						<CompactModalHeader>
							Connect Wallet
							<CompactModalCloseButton onClick={modal.remove}>
								<ModalCloseIcon />
							</CompactModalCloseButton>
						</CompactModalHeader>
						<CompactModalBody>
							<div className='flex flex-col gap-2.5 rounded-lg bg-dark400 p-4'>
								{!walletCryptoAvailable && (
									<BlueWarning className='px-3 leading-6'>
										Open this app on localhost or HTTPS to connect a wallet.
									</BlueWarning>
								)}
								{availableWallets.map(({ id, name, isInstalled }) => (
									<Button
										variant='primary'
										onClick={() => {
											connect(id)
											modal.remove()
										}}
										disabled={!isInstalled || !walletCryptoAvailable}
										key={id}
									>
										Connect {name}
									</Button>
								))}
							</div>
						</CompactModalBody>
					</CompactModalContent>
				</ModalLayoutContainer>
			</CompactModalContainer>
		</Modal>
	)
})
