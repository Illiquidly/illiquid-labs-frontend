import React from 'react'
import { useTranslation } from 'next-i18next/pages'
import NiceModal, { useModal } from '@ebay/nice-modal-react'
import { uniqBy } from 'lodash'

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
import {
	CoinText,
	CounterTradeComment,
	FiltersSection,
	ModalBody,
	ModalContent,
	ModalContentHeader,
	ModalHeader,
	ModalOverlay,
	ModalTitle,
	NFTCardsGrid,
	SearchContainer,
	Wallet,
} from './ViewCounterOfferModal.styled'

export interface ViewCounterOfferModalProps {
	title?: string
	children?: React.ReactNode
	counterTrade?: CounterTrade
}

export const ViewCounterOfferModal = NiceModal.create(
	({ title, counterTrade }: ViewCounterOfferModalProps) => {
		const { t } = useTranslation()
		const modal = useModal()
		const nfts = React.useMemo(
			() =>
				(counterTrade?.tradeInfo.associatedAssets ?? [])
					.filter(({ cw721Coin }) => cw721Coin)
					.map(({ cw721Coin }) => cw721Coin as NFT),
			[counterTrade]
		)

		const coins = React.useMemo(
			() =>
				(counterTrade?.tradeInfo?.associatedAssets ?? [])
					.filter(x => x.coin)
					.map(x => x.coin) as HumanCoin[],
			[counterTrade]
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
					: true)
		)

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalOverlay>
					<ModalHeader>
						<ModalContent>
							<div className='ml-auto mr-[-12px]'>
								<button
									type='button'
									className='inline-flex size-10 items-center justify-center border-0 bg-transparent p-0 text-inherit cursor-pointer'
									onClick={modal.hide}
								>
									<ModalCloseIcon />
								</button>
							</div>
						</ModalContent>
					</ModalHeader>

					<ModalBody>
						<ModalContent>
							<div className='flex flex-col'>
								<ModalContentHeader>
									<div className='flex w-full'>
										<ModalTitle>{title}</ModalTitle>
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
								</ModalContentHeader>
								<ModalContentHeader>
									<Wallet>{getShortText(counterTrade?.tradeInfo.owner ?? '', 8)}</Wallet>
								</ModalContentHeader>
								<ModalContentHeader>
									<CounterTradeComment>
										{`''${
											counterTrade?.tradeInfo?.additionalInfo?.ownerComment?.comment ?? ''
										}''`}
									</CounterTradeComment>
								</ModalContentHeader>
								<ModalContentHeader>
									{coins.map(({ amount, currency }) => (
										<CoinText key={`${currency}-${amount}`}>{`${amount} ${currency}`}</CoinText>
									))}
								</ModalContentHeader>
							</div>

							<div className='mt-4 flex flex-1 flex-col overflow-auto pr-[10px] sm:mt-8 md:pr-0'>
								<div className='flex h-full flex-col'>
									<div className='flex min-h-[50px] gap-3 md:pr-[10px]'>
										<SearchContainer>
											<SearchInput
												onChange={e => setSearchName(e.target.value)}
												value={searchName}
												placeholder={t('common:search')}
											/>
										</SearchContainer>
									</div>
									<OnlyMobileAndTablet>
										<div className='h-2' />
										<div className='flex h-[50px] gap-[10px]'>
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

									<div className='mt-4 flex gap-[34px] overflow-visible sm:mt-8 md:mt-9 md:overflow-auto'>
										<FiltersSection>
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
										</FiltersSection>

										<div className='w-full overflow-visible md:overflow-auto md:pr-[10px]'>
											<NFTCardsGrid>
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
											</NFTCardsGrid>
										</div>
									</div>
								</div>
							</div>
						</ModalContent>
					</ModalBody>
				</ModalOverlay>
			</Modal>
		)
	}
)

ViewCounterOfferModal.defaultProps = {
	title: 'All NFTs',
}
