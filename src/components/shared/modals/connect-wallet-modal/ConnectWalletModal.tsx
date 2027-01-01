import NiceModal, { useModal } from '@ebay/nice-modal-react'
import { useWallet } from '@terra-money/wallet-kit'
import { Button, Modal } from 'components/ui'
import { ModalCloseIcon } from 'assets/icons/modal'
import { ModalLayoutContainer } from 'components/layout'
import {
	CompactModalBody,
	CompactModalCloseButton,
	CompactModalContainer,
	CompactModalContent,
	CompactModalHeader,
} from '../common'

export const ConnectWalletModal = NiceModal.create(() => {
	const { connect, availableWallets } = useWallet()

	const modal = useModal()

	return (
		<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
			<CompactModalContainer>
				<ModalLayoutContainer>
					<CompactModalContent>
						<CompactModalHeader>
							{'Connect Wallet'}
							<CompactModalCloseButton onClick={modal.remove}>
								<ModalCloseIcon />
							</CompactModalCloseButton>
						</CompactModalHeader>
						<CompactModalBody>
							<div className='flex flex-col gap-2.5 rounded-lg bg-dark400 p-4'>
								{availableWallets.map(({ id, name, isInstalled }) => (
									<Button
										variant='primary'
										onClick={() => {
											connect(id)
											modal.remove()
										}}
										disabled={!isInstalled}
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
