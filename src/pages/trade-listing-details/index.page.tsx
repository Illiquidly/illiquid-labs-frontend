import React from 'react'
import NiceModal from '@ebay/nice-modal-react'
import { useQuery } from '@tanstack/react-query'
import { useRouter } from 'next/router'

import {
	AttributeCard,
	BlueWarning,
	Button,
	DescriptionCard,
	DescriptionCardItem,
	Loader,
} from 'components/ui'


import {
	Row,
	TradeHeaderActionsRow,
	CounterOffersTable,
	TradeListingsYouMightLike,
	CounterOffersTableTitle,
	OwnerName,
	OwnerAvatarImg,
} from 'components/trade-listing-details'

import { AvatarIcon, CalendarIcon, WalletIcon } from 'assets/icons/mixed'
import useHeaderActions from 'hooks/useHeaderActions'
import * as ROUTES from 'constants/routes'
import { TRADE_STATE } from 'services/api/tradesService'
import { NFT } from 'services/api/walletNFTsService'
import { CounterTradesService } from 'services/api'
import { asyncAction } from 'utils/js/asyncAction'

import useAddress from 'hooks/useAddress'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import useFavoriteTrades from 'hooks/query/useFavoriteTrades'
import useFavoriteTradeMutations from 'hooks/query/useFavoriteTradeMutations'
import useTradeDetail from 'hooks/query/useTradeDetail'
import NFTPreviewImages from 'components/shared/nft-preview-images/NFTPreviewImages'
import TradeIcon from 'assets/icons/mixed/components/TradeIcon'
import { ACCEPTED_COUNTER_TRADE } from 'constants/useQueryKeys'
import { CounterTrade } from 'services/api/counterTradesService'
import { Coin, Cw1155Coin } from 'types'
import { LookingFor } from 'components/shared/trade/looking-for'
import { P2PTradingContract } from 'services/blockchain'
import useNameService from 'hooks/useNameService'
import { fromIPFSImageURLtoImageURL } from 'utils/blockchain/ipfs'
import {
	TxBroadcastingModal,
	ViewNFTsModal,
	ViewNFTsModalProps,
	ViewNFTsModalResult,
} from 'components/shared'
import { LayoutContainer, Page } from 'components/layout'
import { DescriptionRow, ImageRow } from 'components/shared/trade'
import { LinkButton } from 'components/link'
import { CreateListingHeader } from 'components/shared/header-actions/CreateListingHeader'
import { getNetworkName } from 'utils/blockchain/terraUtils'
import { first, sample } from 'utils/js/collections'
import { fromNow } from 'utils/js/date'


export default function ListingDetails() {
	useHeaderActions(<CreateListingHeader href={ROUTES.TRADE_CREATE_LISTING} />)

	const route = useRouter()

	const networkName = getNetworkName()

	const myAddress = useAddress()

	const { tradeId } = route.query ?? {}

	const { toggleFavoriteTrade } = useFavoriteTradeMutations()

	const { data: verifiedCollections } = useVerifiedCollections()

	const {
		data: trade,
		isLoading,
		refetch,
	} = useTradeDetail(tradeId)

	const { data: favoriteTrades } = useFavoriteTrades()

	const { data: acceptedCounterTrades } = useQuery({
		queryKey: [ACCEPTED_COUNTER_TRADE, tradeId, networkName, myAddress],
		queryFn: async () =>
			CounterTradesService.getAllCounterTrades(
				networkName,
				{
					owners: [myAddress],
					tradeIds: [`${tradeId}`],
					states: [TRADE_STATE.Accepted],
				},
				{
					limit: 1,
					page: 1,
				}
			),
		retry: true,
	})

	const [ownerInfo] = useNameService(
		trade?.tradeInfo?.owner ? [trade?.tradeInfo?.owner] : []
	)

	const ownerName =
		ownerInfo?.extension?.publicName ?? ownerInfo?.extension?.name

	const [acceptedCounterTrade] = acceptedCounterTrades?.data ?? []

	const { tradeInfo } = trade ?? {}
	const { additionalInfo, whitelistedUsers } = tradeInfo ?? {}

	const [tradePreview, setTradePreview] = React.useState<{
		coin?: Coin
		cw721Coin?: NFT
		cw1155Coin?: Cw1155Coin
	} | null>(null)

	React.useEffect(() => {
		if (trade) {
			setTradePreview(additionalInfo?.tradePreview ?? null)
		}
	}, [trade])

	const countererWithdrawAccepted = async (counterTrade: CounterTrade) => {
		await NiceModal.show(TxBroadcastingModal, {
			transactionAction: P2PTradingContract.withdrawPendingAssets(
				counterTrade.trade.tradeId
			),
			closeOnFinish: true,
		})

		refetch()

		await CounterTradesService.getCounterTrade(
			networkName,
			counterTrade.trade.tradeId,
			counterTrade.counterId
		)
	}

	const handleViewAllNFTs = async () => {
		if (!trade) {
			return
		}
		const [, result] = await asyncAction<ViewNFTsModalResult>(
			NiceModal.show(ViewNFTsModal, {
				nfts: (trade?.tradeInfo.associatedAssets ?? [])
					.filter(({ cw721Coin }) => cw721Coin)
					.map(({ cw721Coin }) => cw721Coin),
				title: "All NFTs",
			} as ViewNFTsModalProps)
		)

		if (result) {
			setTradePreview(oldPrev => ({ ...oldPrev, cw721Coin: result.nft }))
		}
	}

	const isMyTrade = trade?.tradeInfo?.owner === myAddress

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
		<Page title={"Illiquid Labs | NFT Infrastructure"}>
			<LayoutContainer>
				{!isLoading ? (
					<>
						<TradeHeaderActionsRow trade={trade} />
						<Row>
							{[TRADE_STATE.Cancelled, TRADE_STATE.Accepted].includes(
								tradeInfo?.state as TRADE_STATE
							) && (
								<BlueWarning className='h-[49px] w-full'>
									{"This item is no longer available"}
								</BlueWarning>
							)}
						</Row>

						<div className='flex flex-col gap-0 md:flex-row md:gap-8'>
							<div className='flex-1 md:w-[491px] md:flex-none'>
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
											<div>{"View all NFTs"}</div>
										</div>
									</Button>
								</Row>
							</div>
							<div className='flex-1'>
								<Row>
									<DescriptionRow
										name={tradePreview?.cw721Coin?.name}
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
												<AttributeCard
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
										<DescriptionCardItem>
											<div className='flex items-center'>
												<div className='h-6 w-6 overflow-hidden rounded'>
													{ownerInfo?.extension?.image ? (
														<OwnerAvatarImg
															src={fromIPFSImageURLtoImageURL(ownerInfo?.extension?.image)}
														/>
													) : (
														<AvatarIcon width='100%' height='100%' />
													)}
												</div>
												{ownerName && (
													<div className='ml-1'>
														<OwnerName>{ownerName}</OwnerName>
													</div>
												)}
												<div className='ml-1 flex-1'>
													{`''${tradeInfo?.additionalInfo?.ownerComment?.comment ?? ''}''`}
												</div>
											</div>
										</DescriptionCardItem>
										<DescriptionCardItem>
											<WalletIcon width='20px' height='20px' color='#fff' />
											<div className='ml-[9px] flex-1'>{tradeInfo?.owner ?? ''}</div>
										</DescriptionCardItem>
										<DescriptionCardItem>
											<CalendarIcon width='20px' height='20px' color='#fff' />
											<div className='ml-[9px] flex-1'>
												{`Listed ${fromNow(tradeInfo?.additionalInfo?.time ?? '')}`}
											</div>
										</DescriptionCardItem>
										{whitelistedUsers && (whitelistedUsers ?? []).length > 0 && (
											<DescriptionCardItem>
												<TradeIcon width='20px' height='20px' color='#fff' />
												<div className='ml-[9px] flex-1'>
													{first(whitelistedUsers) ?? ''}
												</div>
											</DescriptionCardItem>
										)}
									</DescriptionCard>
								</Row>
								{Boolean((additionalInfo?.lookingFor ?? []).length) && (
									<Row>
										<LookingFor secondary lookingFor={additionalInfo?.lookingFor ?? []} />
									</Row>
								)}

								{!isMyTrade &&
									trade &&
									[TRADE_STATE.Published, TRADE_STATE.Countered].includes(
										tradeInfo?.state as TRADE_STATE
									) && (
										<Row>
											<LinkButton
												size='extraLarge'
												href={`${ROUTES.TRADE_CREATE_COUNTER_LISTING}?tradeId=${tradeId}`}
												fullWidth
												variant='gradient'
											>
												<div>{"Make offer"}</div>
											</LinkButton>
										</Row>
									)}

								{/* Case when counterer withdraws my trade, after accepting. */}
								{tradeInfo &&
									!isMyTrade &&
									[TRADE_STATE.Accepted].includes(tradeInfo?.state) &&
									acceptedCounterTrade &&
									!tradeInfo?.assetsWithdrawn && (
										<Row>
											<Button
												size='extraLarge'
												fullWidth
												variant='gradient'
												onClick={async () =>
													countererWithdrawAccepted(acceptedCounterTrade)
												}
											>
												{"Withdraw"}
											</Button>
										</Row>
									)}
							</div>
						</div>

						<Row>
							<div className='flex flex-1 flex-col'>
								<div className='py-2'>
									<CounterOffersTableTitle>
										{"Counter Offers"}
									</CounterOffersTableTitle>
								</div>
								<CounterOffersTable trade={trade} refetchTrade={refetch} />
							</div>
						</Row>
						<TradeListingsYouMightLike
							search={
								tradePreview?.cw721Coin?.collectionName ??
								sample(verifiedCollections ?? [])?.collectionName ??
								''
							}
							tradeId={trade?.tradeId}
						/>
					</>
				) : (
					<div className='flex h-screen items-center justify-center'>
						<Loader />
					</div>
				)}
			</LayoutContainer>
		</Page>
	)
}
