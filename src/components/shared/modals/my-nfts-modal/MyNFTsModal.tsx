import React, { useState } from 'react'
import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon } from 'assets/icons/modal'
import {
	Button,
	CheckboxCard,
	DropdownMultiselect,
	Modal,
	MultiSelectInputOption,
	SearchInput,
	SelectCard,
	Loader,
	Select,
} from 'components/ui'

import useMyNFTs from 'hooks/useMyNFTs'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import { NFT } from 'services/api/walletNFTsService'

import { NFTS_SORT_VALUE } from 'components/shared/modals/my-nfts-modal/MyNFTsModal.model'
import { SelectOption } from 'components/ui/select/Select'
import { OnlyMobileAndTablet } from 'components/layout'
import { NFTCard } from 'components/shared/nft-card'
import useSelectedNFTs from './hooks/useSelectedNFTs'
import {
	ModalTitle,
	PickerCloseButton,
	PickerFiltersSection,
	PickerModalBody,
	PickerModalContent,
	PickerModalContentHeader,
	PickerEmptyState,
	PickerModalOverlay,
	PickerNFTCardsGrid,
	PickerSearchContainer,
} from '../common'

const NO_NFTS_MESSAGE = 'There are no NFTs to show.'
const NO_NFTS_MATCH_MESSAGE = 'No NFTs match your search.'

export interface MyNFTsModalProps {
	title?: string
	children?: React.ReactNode
	addNFTsButtonLabel?: string
	inViewMode?: boolean
	selectedNFTs?: NFT[]
}

export const MyNFTsModal = NiceModal.create(
	({
		title = 'My NFTs',
		addNFTsButtonLabel = 'Add NFTs to Trade',
		selectedNFTs: defaultSelectedNFTs = [],
		inViewMode = false,
	}: MyNFTsModalProps) => {
		const modal = useModal()
		const [selectedCollections, setSelectedCollections] = React.useState<
			MultiSelectInputOption[]
		>([])

		const sortOptions: SelectOption[] = [
			{
				value: NFTS_SORT_VALUE.ASCENDING,
				label: 'A to Z',
			},
			{
				value: NFTS_SORT_VALUE.DESCENDING,
				label: 'Z to A',
			},
		]

		const [defaultSort] = sortOptions
		const [selectedSortValue, setSelectedSortValue] = useState(defaultSort.value)
		const [dropdownRefElement, setDropdownRefElement] =
			React.useState<HTMLDivElement | null>(null)
		const [searchName, setSearchName] = React.useState<string>('')

		const {
			partiallyLoading,
			fullyLoading,
			ownedNFTs,
			ownedNFTCount,
			ownedCollections,
			fetchMyNFTs,
		} = useMyNFTs({
			collectionAddresses: selectedCollections.map(({ value }) => value),
			name: searchName,
			sort: selectedSortValue as NFTS_SORT_VALUE,
		})

		const isLoadingNFTs =
			partiallyLoading || (fullyLoading && ownedNFTCount === 0)
		const hasActiveFilters =
			Boolean(searchName) || selectedCollections.length > 0
		const emptyStateMessage =
			ownedNFTCount > 0 && hasActiveFilters
				? NO_NFTS_MATCH_MESSAGE
				: NO_NFTS_MESSAGE

		const { data: verifiedCollections } = useVerifiedCollections()

		const {
			selectedNFTs = [],
			addSelectedNFT,
			removeSelectedNFT,
		} = useSelectedNFTs(defaultSelectedNFTs)

		React.useEffect(() => {
			if (modal.visible) {
				fetchMyNFTs()
			}
		}, [modal.visible])

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<PickerModalOverlay>
					<PickerModalBody>
						<PickerModalContent>
							<div className='flex flex-col'>
								<PickerModalContentHeader>
									<div className='flex w-full items-center gap-3'>
										<ModalTitle>{title}</ModalTitle>
										<div className='ml-auto'>
											{!inViewMode && (
												<div className='hidden md:flex'>
													<Button
														variant='gradient'
														className='font-normal'
														fullWidth
														onClick={() => {
															modal.resolve(selectedNFTs)
															modal.remove()
														}}
													>
														{addNFTsButtonLabel}
													</Button>
												</div>
											)}
										</div>
										<PickerCloseButton onClick={modal.hide}>
											<ModalCloseIcon fill='#395e71' />
										</PickerCloseButton>
									</div>
								</PickerModalContentHeader>
							</div>

							<div className='mt-4 flex flex-1 flex-col overflow-auto pr-2.5 sm:mt-8 md:pr-0'>
								<div className='flex flex-1 flex-col sm:flex-1 md:h-full md:flex-none'>
									<div className='flex min-h-[50px] gap-3 md:pr-2.5'>
										<PickerSearchContainer>
											<SearchInput
												placeholder='Search'
												onChange={e => setSearchName(e.target.value)}
												value={searchName}
											/>
										</PickerSearchContainer>
										<div className='hidden max-w-[206px] flex-1 md:flex'>
											<Select
												value={selectedSortValue}
												options={sortOptions}
												onChange={(value: string) => setSelectedSortValue(value)}
											/>
										</div>
									</div>
									<div className='sticky top-0 z-header bg-dark100'>
										<OnlyMobileAndTablet>
											<div className='h-2' />
											<div className='flex h-[50px] gap-2.5'>
												<DropdownMultiselect
													dropdownReferenceElement={dropdownRefElement}
													label='Collections'
													placeholder='Type here to search...'
													value={selectedCollections}
													onChange={collections => setSelectedCollections(collections)}
													options={ownedCollections.map(
														({ collectionName, collectionAddress }) => ({
															label: collectionName,
															value: collectionAddress,
														}),
													)}
												/>

												<Select
													dropdownReferenceElement={dropdownRefElement}
													value={selectedSortValue}
													options={sortOptions}
													onChange={(value: string) => setSelectedSortValue(value)}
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
										<div className='mt-2 flex pb-4 sm:pb-8 md:hidden'>
											{!inViewMode && (
												<Button
													variant='gradient'
													className='px-0 py-3 font-normal'
													fullWidth
													onClick={() => {
														modal.resolve(selectedNFTs)
														modal.remove()
													}}
												>
													{addNFTsButtonLabel}
												</Button>
											)}
										</div>
									</div>

									{isLoadingNFTs ? (
										<div className='flex flex-1 items-center justify-center'>
											<Loader loadingText='loading...' />
										</div>
									) : !ownedNFTs.length ? (
										<PickerEmptyState message={emptyStateMessage} />
									) : (
										<div className='flex gap-8.5 overflow-[initial] md:mt-9 md:overflow-auto'>
											<PickerFiltersSection>
												{ownedCollections.map(({ collectionAddress, collectionName }) => {
													const checked = selectedCollections
														.map(({ value }) => value)
														.includes(collectionAddress)

													const setCollections = prevCollectionAddresses => {
														if (checked) {
															return selectedCollections.filter(
																collection => collection.value !== collectionAddress,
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
														<div key={collectionAddress} className='max-h-[66px] flex-1'>
															<CheckboxCard
																checked={checked}
																onChange={() => setSelectedCollections(setCollections)}
																title={collectionName}
															/>
														</div>
													)
												})}
											</PickerFiltersSection>

											<div className='w-full overflow-[initial] md:overflow-auto md:pr-2.5'>
												<PickerNFTCardsGrid>
													{ownedNFTs.map(nft => {
														const checked = selectedNFTs.some(
															({ collectionAddress, tokenId }) =>
																collectionAddress === nft.collectionAddress &&
																tokenId === nft.tokenId,
														)

														return (
															<div key={`${nft.collectionAddress}_${nft.tokenId}`}>
																<NFTCard
																	{...nft}
																	verified={(verifiedCollections ?? []).some(
																		({ collectionAddress }) =>
																			nft.collectionAddress === collectionAddress,
																	)}
																	onCardClick={() =>
																		checked ? removeSelectedNFT(nft) : addSelectedNFT(nft)
																	}
																	checked={checked}
																/>
															</div>
														)
													})}
												</PickerNFTCardsGrid>
											</div>
										</div>
									)}
								</div>
							</div>

							{selectedNFTs.length > 0 && (
								<div className='absolute bottom-0 left-0 right-0 mx-auto flex h-[160px] max-w-[288px] justify-center sm:max-w-[424px]'>
									<SelectCard items={selectedNFTs} onRemove={removeSelectedNFT} />
								</div>
							)}
						</PickerModalContent>
					</PickerModalBody>
				</PickerModalOverlay>
			</Modal>
		)
	},
)
