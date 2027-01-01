import React from 'react'
import { useTranslation } from 'next-i18next/pages'
import { uniqBy } from 'lodash'
import NiceModal, { useModal } from '@ebay/nice-modal-react'
import { ModalCloseIcon } from 'assets/icons/modal'
import {
	CheckboxCard,
	DropdownMultiselect,
	Modal,
	MultiSelectInputOption,
	SearchInput,
} from 'components/ui'

import { OnlyMobileAndTablet } from 'components/layout/layout'

import { NFT } from 'services/api/walletNFTsService'

import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import { NFTCard } from 'components/shared/nft-card'
import {
	ModalTitle,
	PickerCloseButton,
	PickerFiltersSection,
	PickerModalBody,
	PickerModalContent,
	PickerModalContentHeader,
	PickerModalHeader,
	PickerModalOverlay,
	PickerNFTCardsGrid,
	PickerSearchContainer,
} from '../common'

export interface ViewNFTsModalProps {
	title?: string
	children?: React.ReactNode
	nfts: NFT[]
}

export interface ViewNFTsModalResult {
	nft: NFT
}

export const ViewNFTsModal = NiceModal.create(
	({ title, nfts }: ViewNFTsModalProps) => {
		const { t } = useTranslation()
		const modal = useModal()

		const { data: verifiedCollections } = useVerifiedCollections()

		const availableCollections = uniqBy(nfts, col => col.collectionAddress)

		const [selectedCollections, setSelectedCollections] = React.useState<
			MultiSelectInputOption[]
		>([])

		const [dropdownRefElement, setDropdownRefElement] =
			React.useState<HTMLDivElement | null>(null)
		const [searchName, setSearchName] = React.useState<string>('')

		const filteredNFTs = nfts.filter(
			nft =>
				(selectedCollections.length
					? selectedCollections
							.map(({ value }) => value)
							.includes(nft.collectionAddress)
					: true) &&
				(searchName
					? (nft?.name || '').toLowerCase().match(`${searchName.toLowerCase()}.*`)
					: true)
		)

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<PickerModalOverlay>
					<PickerModalHeader>
						<PickerModalContent>
							<div className='-mr-3 ml-auto'>
								<PickerCloseButton onClick={modal.hide}>
									<ModalCloseIcon />
								</PickerCloseButton>
							</div>
						</PickerModalContent>
					</PickerModalHeader>

					<PickerModalBody>
						<PickerModalContent>
							<div className='flex flex-col'>
								<PickerModalContentHeader>
									<div className='flex w-full'>
										<ModalTitle>{title}</ModalTitle>
									</div>
									<OnlyMobileAndTablet>
										<PickerCloseButton onClick={modal.hide}>
											<ModalCloseIcon fill='#395e71' />
										</PickerCloseButton>
									</OnlyMobileAndTablet>
								</PickerModalContentHeader>
							</div>

							<div className='mt-4 flex flex-1 flex-col overflow-auto pr-2.5 sm:mt-8 md:pr-0'>
								<div className='flex h-full flex-col'>
									<div className='flex min-h-[50px] gap-3 md:pr-2.5'>
										<PickerSearchContainer>
											<SearchInput
												onChange={e => setSearchName(e.target.value)}
												value={searchName}
												placeholder={t('common:search')}
											/>
										</PickerSearchContainer>
									</div>
									<OnlyMobileAndTablet>
										<div className='h-2' />
										<div className='flex h-[50px] gap-2.5'>
											<DropdownMultiselect
												dropdownReferenceElement={dropdownRefElement}
												label='Collections'
												value={selectedCollections}
												onChange={collections => setSelectedCollections(collections)}
												options={availableCollections.map(
													({ collectionAddress, collectionName }) => ({
														label: collectionName,
														value: collectionAddress,
													})
												)}
											/>
										</div>
										<div
											ref={setDropdownRefElement}
											style={{
												width: '100%',
												height: '0px',
											}}
										/>
									</OnlyMobileAndTablet>

									<div className='mt-4 flex gap-[34px] overflow-[initial] sm:mt-8 md:mt-9 md:overflow-auto'>
										<PickerFiltersSection>
											{availableCollections.map(
												({ collectionAddress, collectionName }) => {
													const checked = selectedCollections
														.map(({ value }) => value)
														.includes(collectionAddress)

													const setCollections = prevCollectionAddresses => {
														if (checked) {
															return selectedCollections.filter(
																collection => collection.value !== collectionAddress
															)
														}
														return [
															...prevCollectionAddresses,
															{
																label: collectionName,
																value: collectionAddress,
															},
														]
													}

													return (
														<div
															key={collectionAddress}
															className='max-h-[66px] flex-1'
														>
															<CheckboxCard
																checked={checked}
																onChange={() => setSelectedCollections(setCollections)}
																title={collectionName}
															/>
														</div>
													)
												}
											)}
										</PickerFiltersSection>

										<div className='w-full overflow-[initial] md:overflow-auto md:pr-2.5'>
											<PickerNFTCardsGrid>
												{filteredNFTs.map(nft => {
													return (
														<div key={`${nft.collectionAddress}_${nft.tokenId}`}>
															<NFTCard
																{...nft}
																verified={(verifiedCollections ?? []).some(
																	({ collectionAddress }) =>
																		nft.collectionAddress === collectionAddress
																)}
																onCardClick={() => {
																	modal.resolve({
																		nft,
																	})
																	modal.remove()
																}}
																checked={false}
															/>
														</div>
													)
												})}
											</PickerNFTCardsGrid>
										</div>
									</div>
								</div>
							</div>
						</PickerModalContent>
					</PickerModalBody>
				</PickerModalOverlay>
			</Modal>
		)
	}
)

ViewNFTsModal.defaultProps = {
	title: 'All NFTs',
}
