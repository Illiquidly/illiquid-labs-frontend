import React from 'react'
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
import { CounterTrade } from 'services/api/counterTradesService'
import getShortText from 'utils/js/getShortText'
import { HumanCoin } from 'types'
import { NFTCard } from 'components/shared'
import { uniqBy } from 'utils/js/collections'

export interface ViewCounterOfferModalProps {
	title?: string
	children?: React.ReactNode
	counterTrade?: CounterTrade
}

export const ViewCounterOfferModal = NiceModal.create(
	({ title = 'All NFTs', counterTrade }: ViewCounterOfferModalProps) => {
		const modal = useModal()
		const nfts = React.useMemo(
			() =>
				(counterTrade?.tradeInfo.associatedAssets ?? [])
					.filter(({ cw721Coin }) => cw721Coin)
					.map(({ cw721Coin }) => cw721Coin as NFT),
			[counterTrade],
		)

		const coins = React.useMemo(
			() =>
				(counterTrade?.tradeInfo?.associatedAssets ?? [])
					.filter(x => x.coin)
					.map(x => x.coin) as HumanCoin[],
			[counterTrade],
		)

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
					: true),
		)

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<div className='flex w-full h-full bg-black/70 flex-col'>
					<div className='hidden md:flex h-[72px] py-6 px-4 justify-center items-center'>
						<div className='flex flex-col w-full h-full max-w-[1272px]'>
							<div className='ml-auto mr-[-12px]'>
								<button
									type='button'
									className='inline-flex size-10 items-center justify-center border-0 bg-transparent p-0 text-inherit cursor-pointer'
									onClick={modal.hide}
								>
									<ModalCloseIcon />
								</button>
							</div>
						</div>
					</div>

					<div className='flex bg-dark100 flex-1 p-5 sm:py-6 sm:px-8 md:py-8 md:px-28 rounded-none md:rounded-t-2xl overflow-hidden justify-center'>
						<div className='flex flex-col w-full h-full max-w-[1272px]'>
							<div className='flex flex-col'>
								<div className='flex justify-between items-center'>
									<div className='flex w-full'>
										<div className='font-body font-bold text-[26px] leading-9 md:text-[34px] md:leading-[48px]'>
											{title}
										</div>
									</div>
									<OnlyMobileAndTablet>
										<button
											type='button'
											className='inline-flex size-10 items-center justify-center border-0 bg-transparent p-0 text-inherit cursor-pointer'
											onClick={modal.hide}
										>
											<ModalCloseIcon fill='#395e71' />
										</button>
									</OnlyMobileAndTablet>
								</div>
								<div className='flex justify-between items-center'>
									<div className='font-body font-bold text-sm leading-5'>
										{getShortText(counterTrade?.tradeInfo.owner ?? '', 8)}
									</div>
								</div>
								<div className='flex justify-between items-center'>
									<div className='font-body font-normal text-xs leading-4 text-gray700'>
										{`''${
											counterTrade?.tradeInfo?.additionalInfo?.ownerComment?.comment ?? ''
										}''`}
									</div>
								</div>
								<div className='flex justify-between items-center'>
									{coins.map(({ amount, currency }) => (
										<div
											className='font-heebo font-medium text-sm leading-5 text-gray600'
											key={`${currency}-${amount}`}
										>{`${amount} ${currency}`}</div>
									))}
								</div>
							</div>

							<div className='mt-4 flex flex-1 flex-col overflow-auto pr-2.5 sm:mt-8 md:pr-0'>
								<div className='flex h-full flex-col'>
									<div className='flex min-h-[50px] gap-3 md:pr-2.5'>
										<div className='flex flex-1'>
											<SearchInput
												onChange={e => setSearchName(e.target.value)}
												value={searchName}
												placeholder='Search'
											/>
										</div>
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
													}),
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

									<div className='mt-4 flex gap-8.5 overflow-visible sm:mt-8 md:mt-9 md:overflow-auto'>
										<div className='flex-col overflow-auto min-w-[280px] hidden md:flex gap-2'>
											{availableCollections.map(
												({ collectionAddress, collectionName }) => {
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
												},
											)}
										</div>

										<div className='w-full overflow-visible md:overflow-auto md:pr-2.5'>
											<div className='grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-2 sm:gap-4 md:gap-8 w-full'>
												{filteredNFTs.map(nft => {
													return (
														<div key={`${nft.collectionAddress}_${nft.tokenId}`}>
															<NFTCard
																{...nft}
																verified={(verifiedCollections ?? []).some(
																	({ collectionAddress }) =>
																		nft.collectionAddress === collectionAddress,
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
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</Modal>
		)
	},
)
