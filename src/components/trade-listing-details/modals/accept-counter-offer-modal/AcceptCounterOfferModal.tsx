import React from 'react'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import { CounterTrade } from 'services/api/counterTradesService'
import { FormProvider, useForm } from 'react-hook-form'
import getShortText from 'utils/js/getShortText'
import { ModalLayoutContainer } from 'components/layout'
import ImagePlaceholder from 'assets/images/ImagePlaceholder'
import { NFT } from 'services/api/walletNFTsService'
import { Trade } from 'services/api/tradesService'
import { LunaIcon } from 'assets/icons/mixed'
import { TradeFee } from 'services/blockchain'
import { TextAreaField } from 'components/form'
import { HumanCoin } from 'types'
import {
	ModalCloseButton,
	ModalBodySpaced,
	ModalContainer,
	ModalHeader,
	ModalContent,
	OfferTitle,
	OfferSubtitle,
	Grid,
	CoinCard,
	PreviewImageContainer,
	PreviewImage,
} from 'components/listing-modals'
import {
	HorizontalTradeLine,
	VerticalTradeLine,
} from 'components/listing-details'

export interface AcceptCounterOfferModalProps {
	counterTrade: CounterTrade
	trade: Trade
	fees: TradeFee
}

export interface AcceptCounterOfferModalResult {
	comment: string
}
interface AcceptCounterOfferModalState {
	comment: string
}

const AcceptCounterOfferModal = NiceModal.create(
	({ trade, counterTrade, fees }: AcceptCounterOfferModalProps) => {
		const modal = useModal()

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
			[trade],
		)

		const counterTradeNFTs = React.useMemo(
			() =>
				(counterTrade?.tradeInfo.associatedAssets ?? [])
					.filter(({ cw721Coin }) => cw721Coin)
					.map(({ cw721Coin }) => cw721Coin as NFT),
			[counterTrade],
		)

		const counterTradeCoins = React.useMemo(
			() =>
				(counterTrade?.tradeInfo?.associatedAssets ?? [])
					.filter(x => x.coin)
					.map(x => x.coin) as HumanCoin[],
			[counterTrade],
		)

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								Accept counter offer
								<ModalCloseButton onClick={modal.remove}>
									<ModalCloseIcon />
								</ModalCloseButton>
							</ModalHeader>
							<ModalBodySpaced>
								<FormProvider {...formMethods}>
									<form onSubmit={formMethods.handleSubmit(onSubmit)}>
										<div className='flex flex-col gap-6'>
											<div className='flex flex-col'>
												<OfferTitle>
													{`Are you sure you’d like to accept the offer from ${getShortText(counterTrade?.tradeInfo.owner ?? '', 8)} ?`}
												</OfferTitle>
												<OfferSubtitle>
													Feel free to send include a message. How exciting!
												</OfferSubtitle>
											</div>

											<div className='flex flex-col sm:flex-col md:flex-row'>
												<div className='flex-1'>
													<OfferTitle>Your listing</OfferTitle>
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
													<OfferTitle>
														{`${getShortText(counterTrade?.tradeInfo?.owner, 6)}'s offer`}
													</OfferTitle>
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
												<OfferTitle>Withdrawal fees if accepted</OfferTitle>
												<CoinCard>
													<LunaIcon />
													{`${fees.amount} ${fees.currency}`}
												</CoinCard>
											</div>

											<div className='flex flex-col'>
												<TextAreaField
													label='Send Message'
													id='comment'
													style={{ height: '128px' }}
													{...register('comment')}
													placeholder='Enter text'
												/>
											</div>
											<div className='flex gap-3 mt-6'>
												<Button onClick={modal.remove} variant='secondary' fullWidth>
													Back to Listing
												</Button>
												<Button variant='gradient' fullWidth type='submit'>
													Accept Offer
												</Button>
											</div>
										</div>
									</form>
								</FormProvider>
							</ModalBodySpaced>
						</ModalContent>
					</ModalLayoutContainer>
				</ModalContainer>
			</Modal>
		)
	},
)
export default AcceptCounterOfferModal
