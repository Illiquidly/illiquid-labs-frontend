import React from 'react'
import { useTranslation } from 'next-i18next/pages'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import { CounterTrade } from 'services/api/counterTradesService'
import { FormProvider, useForm } from 'react-hook-form'
import getShortText from 'utils/js/getShortText'
import { ModalLayoutContainer } from 'components/layout'
import {
	HorizontalTradeLine,
	VerticalTradeLine,
} from 'components/trade-listing-details'
import ImagePlaceholder from 'assets/images/ImagePlaceholder'
import { NFT } from 'services/api/walletNFTsService'
import { Trade } from 'services/api/tradesService'
import { LunaIcon } from 'assets/icons/mixed'
import { TradeFee } from 'services/blockchain'
import { TextAreaField } from 'components/form'
import { HumanCoin } from 'types'
import {
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	Title,
	Subtitle,
	Grid,
	CoinCard,
	PreviewImageContainer,
	PreviewImage,
} from './AcceptCounterOfferModal.styled'
import { ModalCloseButton } from 'components/listing-modals'

export interface AcceptCounterOfferModalProps {
	counterTrade: CounterTrade
	trade: Trade
	fees: TradeFee
}

export interface AcceptCounterOfferModalResult {
	comment: string
}
export interface AcceptCounterOfferModalState {
	comment: string
}

const AcceptCounterOfferModal = NiceModal.create(
	({ trade, counterTrade, fees }: AcceptCounterOfferModalProps) => {
		const modal = useModal()

		const { t } = useTranslation(['common', 'trade-listings'])


		const formMethods = useForm<AcceptCounterOfferModalState>({
			mode: 'all',
			defaultValues: {
				comment: '',
			},
		})

		const { register } = formMethods

		const onSubmit = ({ comment }) => {
			modal.resolve({
				comment,
			} as AcceptCounterOfferModalResult)
			modal.remove()
		}

		const tradeNFTs = React.useMemo(
			() =>
				(trade?.tradeInfo.associatedAssets ?? [])
					.filter(({ cw721Coin }) => cw721Coin)
					.map(({ cw721Coin }) => cw721Coin as NFT),
			[trade]
		)

		const counterTradeNFTs = React.useMemo(
			() =>
				(counterTrade?.tradeInfo.associatedAssets ?? [])
					.filter(({ cw721Coin }) => cw721Coin)
					.map(({ cw721Coin }) => cw721Coin as NFT),
			[counterTrade]
		)

		const counterTradeCoins = React.useMemo(
			() =>
				(counterTrade?.tradeInfo?.associatedAssets ?? [])
					.filter(x => x.coin)
					.map(x => x.coin) as HumanCoin[],
			[counterTrade]
		)

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								{t('trade-listings:accept-counter-offer-modal.title')}
								<ModalCloseButton onClick={modal.remove}>
								<ModalCloseIcon />
							</ModalCloseButton>
							</ModalHeader>
							<ModalBody>
								<FormProvider {...formMethods}>
									<form onSubmit={formMethods.handleSubmit(onSubmit)}>
										<div className='flex flex-col gap-6'>
											<div className='flex flex-col'>
												<Title>
													{t('trade-listings:accept-counter-offer-modal.question', {
														username: getShortText(counterTrade?.tradeInfo.owner ?? '', 8),
													})}
												</Title>
												<Subtitle>
													{t('trade-listings:accept-counter-offer-modal.note')}
												</Subtitle>
											</div>

											<div className='flex flex-col sm:flex-col md:flex-row'>
												<div className='flex-1'>
													<Title>
														{t('trade-listings:offer-accepted-modal.your-listing')}
													</Title>
													<Grid>
														{tradeNFTs.map(nft => (
															<PreviewImageContainer
																key={`${nft.collectionAddress}_${nft.tokenId}`}
															>
																{nft?.imageUrl?.every(img => img === '') ? (
																	<div className='flex max-w-[61px] max-h-[61px]'>
																		<ImagePlaceholder width='100%' height='100%' />
																	</div>
																) : (
																	<PreviewImage src={nft?.imageUrl ?? []} />
																)}
															</PreviewImageContainer>
														))}
													</Grid>
												</div>
												<div className='block sm:block md:hidden'>
													<HorizontalTradeLine />
												</div>
												<div className='hidden sm:hidden md:block'>
													<VerticalTradeLine />
												</div>
												<div className='flex flex-col flex-1'>
													<Title>
														{t('trade-listings:offer-accepted-modal.offer', {
															username: getShortText(counterTrade?.tradeInfo?.owner, 6),
														})}
													</Title>
													<Grid>
														{counterTradeNFTs.map(nft => (
															<PreviewImageContainer
																key={`${nft.collectionAddress}_${nft.tokenId}`}
															>
																{nft?.imageUrl?.every(img => img === '') ? (
																	<div className='flex max-w-[61px] max-h-[61px]'>
																		<ImagePlaceholder width='100%' height='100%' />
																	</div>
																) : (
																	<PreviewImage src={nft?.imageUrl ?? []} />
																)}
															</PreviewImageContainer>
														))}
													</Grid>
													<div className='flex mt-2 flex-col gap-2'>
														{counterTradeCoins.map(({ amount, currency }) => (
															<CoinCard key={JSON.stringify({ amount, currency })}>
																<LunaIcon />
																{`${amount} ${currency}`}
															</CoinCard>
														))}
													</div>
												</div>
											</div>

											<div className='flex flex-col'>
												<Title>
													{t('trade-listings:accept-counter-offer-modal:withdrawal-fees')}
												</Title>
												<CoinCard>
													<LunaIcon />
													{t('common:total-fees', {
														amount: fees.amount,
														currency: fees.currency,
													})}
												</CoinCard>
											</div>

											<div className='flex flex-col'>
												<TextAreaField
													label={t('trade-listings:accept-counter-offer-modal:send-message')}
													id='comment'
													style={{ height: '128px' }}
													{...register('comment')}
													placeholder={t(
														'trade-listings:accept-counter-offer-modal:enter-text'
													)}
												/>
											</div>
											<div className='flex gap-3 mt-6'>
												<Button onClick={modal.remove} variant='secondary' fullWidth>
													{t('trade-listings:accept-counter-offer-modal.back-to-listing')}
												</Button>
												<Button variant='gradient' fullWidth type='submit'>
													{t('trade-listings:accept-counter-offer-modal.accept-offer')}
												</Button>
											</div>
										</div>
									</form>
								</FormProvider>
							</ModalBody>
						</ModalContent>
					</ModalLayoutContainer>
				</ModalContainer>
			</Modal>
		)
	}
)
export default AcceptCounterOfferModal
