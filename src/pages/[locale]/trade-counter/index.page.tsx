import React from 'react'
import { useTranslation } from 'next-i18next/pages'
import NiceModal from '@ebay/nice-modal-react'

import {
	Button,
	Card,
	DescriptionCard,
	DescriptionCardItem,
	Loader,
	AttributeCard as PrimaryAttributeCard,
} from 'components/ui'

import { makeStaticPaths, makeStaticProps } from 'lib/getStatic'
import moment from 'moment'

import {
	HorizontalTradeLine,
	Row,
	VerticalTradeLine,
} from 'components/trade-listing-details'

import {
	ArrowLeftIcon,
	AvatarIcon,
	CalendarIcon,
	WalletIcon,
} from 'assets/icons/mixed'
import useHeaderActions from 'hooks/useHeaderActions'
import * as ROUTES from 'constants/routes'
import { useRouter } from 'next/router'
import { NFT } from 'services/api/walletNFTsService'
import { CounterTradesService } from 'services/api'
import { asyncAction } from 'utils/js/asyncAction'

import NFTPreviewImages from 'components/shared/nft-preview-images/NFTPreviewImages'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import useFavoriteTrades from 'hooks/query/useFavoriteTrades'
import useFavoriteTradeMutations from 'hooks/query/useFavoriteTradeMutations'
import useTradeDetail from 'hooks/query/useTradeDetail'
import { CreateListingHeader } from 'components/shared/header-actions/CreateListingHeader'
import { yupResolver } from '@hookform/resolvers/yup'
import { FormProvider, useForm } from 'react-hook-form'
import SelectNFTs from 'components/trade-counter/SelectNFTs'

import { TxReceipt } from 'services/blockchain/blockchain.interface'
import {
	SubmitCounterOfferModal,
	SubmitCounterOfferModalProps,
} from 'components/trade-counter/modals'
import SubmitCounterOfferSuccessModal, {
	SubmitCounterOfferSuccessModalProps,
} from 'components/trade-counter/modals/submit-counter-offer-success/SubmitCounterOfferSuccessModal'
import { Coin } from 'types'
import useAddress from 'hooks/useAddress'
import terraUtils, {
	amountConverter,
	getNetworkName,
} from 'utils/blockchain/terraUtils'
import { TradeCounterValidationSchema } from 'constants/validation-schemas/trade-counter'
import { TradeCounterForm } from 'types/trade-counter'
import { P2PTradingContract } from 'services/blockchain'
import {
	ModalTitle,
	TxBroadcastingModal,
	ViewNFTsModal,
	ViewNFTsModalProps,
	ViewNFTsModalResult,
} from 'components/shared'
import { LayoutContainer, Page } from 'components/layout'
import { LinkButton } from 'components/link'
import { DescriptionRow, ImageRow } from 'components/shared/trade'

const getStaticProps = makeStaticProps(['common', 'trade-listings', 'trade'])
const getStaticPaths = makeStaticPaths()

export { getStaticPaths, getStaticProps }

export default function TradeCounter() {
	useHeaderActions(<CreateListingHeader href={ROUTES.TRADE_CREATE_LISTING} />)

	const { t } = useTranslation(['common', 'trade-listings'])

	const route = useRouter()

	const networkName = getNetworkName()

	const { tradeId } = route.query ?? {}

	const myAddress = useAddress()

	const { toggleFavoriteTrade } = useFavoriteTradeMutations()

	const { data: verifiedCollections } = useVerifiedCollections()

	const { data: trade, isLoading } = useTradeDetail(tradeId)

	const { data: favoriteTrades } = useFavoriteTrades()

	const { tradeInfo } = trade ?? {}
	const { additionalInfo, whitelistedUsers } = tradeInfo ?? {}

	const [tradePreview, setTradePreview] = React.useState<{
		coin?: Coin
		cw721Coin?: NFT
		cw1155Coin?: any
	} | null>(null)

	React.useEffect(() => {
		if (trade) {
			setTradePreview(additionalInfo?.tradePreview ?? null)
		}
	}, [trade])

	const formMethods = useForm<TradeCounterForm>({
		mode: 'all',
		resolver: yupResolver(TradeCounterValidationSchema),
		defaultValues: {
			selectedNFTs: [],
			tokenName: 'Luna',
		},
	})

	const handleViewAllNFTs = async () => {
		if (!trade) {
			return
		}
		const [, result] = await asyncAction<ViewNFTsModalResult>(
			NiceModal.show(ViewNFTsModal, {
				nfts: (trade?.tradeInfo.associatedAssets ?? [])
					.filter(({ cw721Coin }) => cw721Coin)
					.map(({ cw721Coin }) => cw721Coin),
				title: t('common:all-nfts'),
			} as ViewNFTsModalProps)
		)

		if (result) {
			setTradePreview(oldPrev => ({ ...oldPrev, cw721Coin: result.nft }))
		}
	}

	const onSubmit = async ({ comment, selectedNFTs, tokenAmount, tokenName }) => {
		if (!tradeId) {
			return
		}

		const assets = [
			...selectedNFTs.map(({ collectionAddress, tokenId }) => ({
				cw721Coin: {
					address: collectionAddress,
					tokenId,
				},
			})),
			...(tokenAmount
				? [
						{
							coin: {
								amount:
									amountConverter.default.userFacingToBlockchainValue(tokenAmount),
								denom: terraUtils.getDenomForCurrency(tokenName),
							},
						},
				  ]
				: []),
		]

		const fees = await P2PTradingContract.simulateTradeFee({
			tradeId: Number(tradeId),
			counterAssets: assets,
		})

		const [, result] = await asyncAction(
			NiceModal.show(SubmitCounterOfferModal, {
				counterTradeNFTs: selectedNFTs,
				counterTradeCoins: [
					...(tokenAmount
						? [
								{
									amount: tokenAmount,
									currency: tokenName,
								},
						  ]
						: []),
				],
				trade,
				fees,
			} as SubmitCounterOfferModalProps)
		)

		if (result) {
			const {
				counterId,
			}: {
				tradeId: string
				counterId: string
			} & TxReceipt = await NiceModal.show(TxBroadcastingModal, {
				transactionAction: P2PTradingContract.listCounterTradeOffer({
					tradeId: Number(tradeId),
					comment,
					cw721Tokens: selectedNFTs,
					amountNative: tokenAmount,
				}),
				closeOnFinish: true,
			})

			formMethods.reset()

			await Promise.all([
				CounterTradesService.getCounterTrade(
					networkName,
					tradeId as string,
					counterId
				),
				NiceModal.show(SubmitCounterOfferSuccessModal, {
					trade,
				} as SubmitCounterOfferSuccessModalProps),
			])
		}
	}

	const liked = Boolean(
		(favoriteTrades ?? []).find(
			favoriteTrade =>
				favoriteTrade.trades.some(fTrade => fTrade.tradeId === Number(tradeId)) &&
				favoriteTrade.user === myAddress
		)
	)

	const toggleLike = () => {
		toggleFavoriteTrade(tradeId as string, liked)
	}

	return (
		<Page title={t('title')}>
			<LayoutContainer>
				<FormProvider {...formMethods}>
					<form onSubmit={formMethods.handleSubmit(onSubmit)}>
						<div className='mb-12 flex flex-col overflow-auto'>
							{!isLoading ? (
								<>
									<div className='flex justify-start py-[22px]'>
										<LinkButton
											href={`${ROUTES.TRADE_LISTING_DETAILS}?tradeId=${tradeId}`}
											className='h-10 p-[13px]'
											variant='secondary'
											startIcon={<ArrowLeftIcon />}
										>
											{t('trade-listings:back-to-listing')}
										</LinkButton>
									</div>
									<Row>
										<ModalTitle>
											{t('trade-listings:trade-counter.submit-counter-offer')}
										</ModalTitle>
									</Row>
									<div className='flex flex-col md:flex-row'>
										<div className='order-1 flex flex-1 md:order-3'>
											<div className='w-full'>
												<SelectNFTs />
											</div>
										</div>

										<div className='order-2 my-2.5 block w-full md:hidden'>
											<HorizontalTradeLine />
										</div>

										<div className='order-2 hidden min-h-full md:block'>
											<VerticalTradeLine />
										</div>

										<Card className='order-3 flex-1 flex-col p-3 md:order-1'>
											<div className='flex-1'>
												<ImageRow
													nft={tradePreview?.cw721Coin}
													imageUrl={tradePreview?.cw721Coin?.imageUrl ?? []}
													onLike={toggleLike}
													liked={liked}
												/>

												<Row>
													<Button fullWidth variant='dark' onClick={handleViewAllNFTs}>
														<div className='flex items-center'>
															<NFTPreviewImages
																nfts={(tradeInfo?.associatedAssets ?? [])
																	.filter(asset => asset.cw721Coin)
																	.map(({ cw721Coin }) => cw721Coin as NFT)}
															/>
															<div>{t('trade-listings:view-all-nfts')}</div>
														</div>
													</Button>
												</Row>
											</div>
											<div className='flex-1'>
												<Row>
													<DescriptionRow
														name={
															<div className='md:text-[30px] md:leading-8'>
																{tradePreview?.cw721Coin?.name}
															</div>
														}
														isPrivate={(whitelistedUsers ?? []).length > 0}
														collectionName={tradePreview?.cw721Coin?.collectionName ?? ''}
														verified={(verifiedCollections ?? []).some(
															({ collectionAddress }) =>
																tradePreview?.cw721Coin?.collectionAddress === collectionAddress
														)}
													/>
												</Row>
												{Boolean(tradePreview?.cw721Coin?.attributes?.length) && (
													<Row>
														<div className='flex flex-wrap gap-[4.3px]'>
															{(tradePreview?.cw721Coin?.attributes ?? []).map(attribute => (
																<PrimaryAttributeCard
																	key={JSON.stringify(attribute)}
																	name={attribute.traitType}
																	value={attribute.value}
																/>
															))}
														</div>
													</Row>
												)}
												<Row>
													<DescriptionCard>
														<DescriptionCardItem style={{ background: '#012539' }}>
															<div className='flex items-center'>
																<AvatarIcon />
																<div className='ml-[3px] flex-1'>
																	{`''${
																		tradeInfo?.additionalInfo?.ownerComment?.comment ?? ''
																	}''`}
																</div>
															</div>
														</DescriptionCardItem>
														<DescriptionCardItem style={{ background: '#012539' }}>
															<WalletIcon width='20px' height='20px' color='#FFFFFF' />
															<div className='ml-[9px] flex-1'>{tradeInfo?.owner ?? ''}</div>
														</DescriptionCardItem>
														<DescriptionCardItem style={{ background: '#012539' }}>
															<CalendarIcon width='20px' height='20px' color='#FFFFFF' />
															<div className='ml-[9px] flex-1'>
																{t(`trade-listings:listed`, {
																	listed: moment(
																		tradeInfo?.additionalInfo?.time ?? ''
																	).fromNow(),
																})}
															</div>
														</DescriptionCardItem>
													</DescriptionCard>
												</Row>
											</div>
										</Card>
									</div>
								</>
							) : (
								<div className='flex h-screen items-center justify-center'>
									<Loader />
								</div>
							)}
						</div>{' '}
					</form>
				</FormProvider>
			</LayoutContainer>
		</Page>
	)
}
