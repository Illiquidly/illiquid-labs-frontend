import React from 'react'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import { ModalLayoutContainer } from 'components/layout'
import { NftInfoResponse } from 'services/blockchain/contracts/nameservice/nameservice'
import ImagePlaceholder from 'assets/images/ImagePlaceholder'
import { fromIPFSImageURLtoImageURL } from 'utils/blockchain/ipfs'
import { WalletIcon } from 'assets/icons/mixed'
import useAddress from 'hooks/useAddress'
import getShortText from 'utils/js/getShortText'
import { FallbackImage as Img } from 'components/ui/fallback-image'
import {
	CompactModalBody,
	CompactModalCloseButton,
	CompactModalContainer,
	CompactModalContent,
	CompactModalHeader,
} from '../common'

export interface ViewUserProfileModalProps {
	user?: NftInfoResponse
}
export interface ViewUserProfileResultProps {
	user?: NftInfoResponse
}

const ViewUserProfileModal = NiceModal.create(
	({ user }: ViewUserProfileModalProps) => {
		const modal = useModal()

		const myAddress = useAddress()

		const imageUrl = React.useMemo(
			() => fromIPFSImageURLtoImageURL(user?.extension?.image ?? ''),
			[user]
		)

		const name = React.useMemo(
			() => user?.extension?.publicName ?? user?.extension?.name,
			[user]
		)

		const bio = React.useMemo(() => user?.extension?.publicBio ?? '', [user])

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<CompactModalContainer>
					<ModalLayoutContainer>
						<CompactModalContent>
							<CompactModalHeader>
								{"Your Profile"}
								<CompactModalCloseButton onClick={modal.remove}>
									<ModalCloseIcon />
								</CompactModalCloseButton>
							</CompactModalHeader>
							<CompactModalBody>
								<div className='rounded-lg bg-dark400 p-4'>
									<div className='flex flex-1 flex-col items-center sm:flex-row sm:gap-[17px]'>
										<div className='flex h-[117px] w-[117px] items-center justify-center overflow-hidden rounded-full bg-dark200'>
											{imageUrl?.every(img => img === '') ? (
												<ImagePlaceholder width='61.56px' height='57.87px' />
											) : (
												<Img src={imageUrl} className='min-h-full min-w-full' />
											)}
										</div>
										<div className='flex flex-1 flex-col items-center gap-2 sm:items-start'>
											<div className='mt-4'>
												<div className="font-['Inter'] text-[21px] font-bold not-italic leading-[30px] tracking-[-0.02em] text-natural50 [font-feature-settings:'salt'_on]">
													{name ?? "Unnamed"}
												</div>
											</div>
											<div className='flex items-center'>
												<WalletIcon width='13.71px' height='11.43px' />
												<div className='ml-2'>
													<div className="font-['Heebo'] text-sm font-normal not-italic leading-[21px] text-gray1000">
														{getShortText(myAddress, 8)}
													</div>
												</div>
											</div>
											<div className='flex flex-row gap-2.5'>
												<Button variant='gradient' disabled>
													{"View Collection"}
												</Button>

												<Button variant='secondary' disabled>
													{"Edit Profile"}
												</Button>
											</div>
										</div>
									</div>
								</div>

								<div className='rounded-lg bg-dark400 p-4'>
									<div className='flex flex-col gap-1'>
										<div className="font-['Heebo'] text-base font-medium not-italic leading-6 text-gray1000 [font-feature-settings:'salt'_on]">
											{"Bio"}
										</div>
										<div className="font-['Heebo'] text-sm font-normal not-italic leading-5 text-gray600 [font-feature-settings:'salt'_on]">
											{bio ?? "-"}
										</div>
									</div>
								</div>
								{/* <Flex
									sx={{
										justifyContent: 'space-between',
										gap: '12px',
										marginTop: '24px',
									}}
								>
									<Button
										variant='secondary'
										fullWidth
										onClick={() => {
											modal.remove()
										}}
									>
										{"Discard"}
									</Button>
									<Button
										variant='gradient'
										fullWidth
										onClick={() => {
											modal.remove()
										}}
									>
										{"Update"}
									</Button>
								</Flex> */}
							</CompactModalBody>
						</CompactModalContent>
					</ModalLayoutContainer>
				</CompactModalContainer>
			</Modal>
		)
	}
)
export default ViewUserProfileModal
