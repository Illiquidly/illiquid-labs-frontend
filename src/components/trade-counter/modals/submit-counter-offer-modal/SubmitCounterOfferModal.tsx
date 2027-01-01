import React from 'react'
import { useTranslation } from 'next-i18next/pages'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import * as ROUTES from 'constants/routes'
import { useRouter } from 'next/router'
import getShortText from 'utils/js/getShortText'
import {
	ModalLayoutContainer,
	OnlyMobileAndTablet,
	OnlyOnDesktop,
} from 'components/layout'
import { Trade } from 'services/api/tradesService'
import { NFT } from 'services/api/walletNFTsService'
import ImagePlaceholder from 'assets/images/ImagePlaceholder'

import {
	HorizontalTradeLine,
	VerticalTradeLine,
} from 'components/trade-listing-details'
import { LunaIcon } from 'assets/icons/mixed'
import { TradeFee } from 'services/blockchain'
import {
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	Title,
	Grid,
	PreviewImageContainer,
	PreviewImage,
	CoinCard,
} from './SubmitCounterOfferModal.styled'
import { ModalCloseButton } from 'components/listing-modals'

export interface SubmitCounterOfferModalProps {
	trade: Trade
	counterTradeNFTs: NFT[]
	counterTradeCoins: { amount: string; currency: string }[]
	fees: TradeFee
}
const SubmitCounterOfferModal = NiceModal.create(
	({
		trade,
		counterTradeNFTs,
		counterTradeCoins,
		fees,
	}: SubmitCounterOfferModalProps) => {
		const modal = useModal()

		const { t } = useTranslation(['common', 'trade-listings'])


		const router = useRouter()

		const tradeNFTs = React.useMemo(
			() =>
				(trade?.tradeInfo.associatedAssets ?? [])
					.filter(({ cw721Coin }) => cw721Coin)
					.map(({ cw721Coin }) => cw721Coin as NFT),
			[trade]
		)

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								{t('trade-listings:submit-counter-offer-modal.title')}
								<ModalCloseButton onClick={modal.remove}>
								<ModalCloseIcon />
							</ModalCloseButton>
							</ModalHeader>
							<ModalBody>
								<div>
									<Title>{t('trade-listings:submit-counter-offer-modal.answer')}</Title>
								</div>

								<div className='flex flex-col sm:flex-col md:flex-row'>
									<div className='flex-1'>
										<Title>
											{t('trade-listings:submit-counter-offer-modal.your-offer')}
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
													<div>{`${Number(amount).toFixed(3)} ${currency}`}</div>
												</CoinCard>
											))}
										</div>
									</div>
									<OnlyMobileAndTablet>
										<HorizontalTradeLine />
									</OnlyMobileAndTablet>
									<OnlyOnDesktop>
										<VerticalTradeLine />
									</OnlyOnDesktop>
									<div className='flex flex-col flex-1'>
										<Title>
											{t('trade-listings:submit-counter-offer-modal.offer', {
												username: getShortText(trade?.tradeInfo?.owner, 6),
											})}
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
								</div>

								<div className='flex flex-col'>
									<Title>
										{t('trade-listings:submit-counter-offer-modal.withdrawal-fees')}
									</Title>
									<CoinCard>
										<LunaIcon />
										{t('common:total-fees', {
											amount: fees.amount,
											currency: fees.currency,
										})}
									</CoinCard>
								</div>
								<div className='flex md:justify-between flex-col sm:flex-col md:flex-row mt-6 sm:mt-6 md:mt-12'>
									<div className='flex flex-1 sm:flex-1 md:flex-[unset] sm:flex md:block'>
										<Button
											variant='dark'
											fullWidth
											onClick={() => {
												router.push(
													`${ROUTES.TRADE_LISTING_DETAILS}?tradeId=${trade.tradeId}`
												)
												modal.remove()
											}}
										>
											{t('trade-listings:submit-counter-offer-modal.back-to-listing')}
										</Button>
									</div>

									<div className='flex justify-between gap-3 mt-3 sm:mt-3 md:mt-0'>
										<div className='flex flex-1 sm:flex-1 md:flex-[unset] sm:flex md:block'>
											<Button variant='secondary' fullWidth onClick={modal.remove}>
												{t('trade-listings:submit-counter-offer-modal.edit-offer')}
											</Button>
										</div>
										<div className='flex flex-1 sm:flex-1 md:flex-[unset] sm:flex md:block'>
											<Button
												variant='gradient'
												fullWidth
												onClick={() => {
													modal.resolve(true)
													modal.remove()
												}}
											>
												{t('trade-listings:submit-counter-offer-modal.submit-offer')}
											</Button>
										</div>
									</div>
								</div>
							</ModalBody>
						</ModalContent>
					</ModalLayoutContainer>
				</ModalContainer>
			</Modal>
		)
	}
)
export default SubmitCounterOfferModal
