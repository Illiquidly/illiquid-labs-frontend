import ImagePlaceholder from 'assets/images/ImagePlaceholder'
import NiceModal from '@ebay/nice-modal-react'
import {
	Table,
	TableHead,
	TableHeadRow,
	TableHeadRowCell,
	TableBody,
	TableBodyRow,
	TableBodyRowCell,
	Button,
	OverflowTip,
} from 'components/ui'
import moment from 'moment'
import { useTranslation } from 'next-i18next/pages'
import {
	CounterTrade,
	CounterTradesService,
} from 'services/api/counterTradesService'
import { Trade, TRADE_STATE } from 'services/api/tradesService'
import { NFT } from 'services/api/walletNFTsService'
import {
	AcceptCounterOfferModal,
	DenyCounterOfferSuccessModal,
	DenyCounterOfferModal,
	AcceptCounterOfferModalProps,
	AcceptCounterOfferModalResult,
	DenyCounterOfferModalProps,
	DenyCounterOfferModalResult,
	DenySuccessModalProps,
	OfferAcceptedModal,
} from 'components/trade-listing-details/modals'
import { asyncAction } from 'utils/js/asyncAction'
import { TxBroadcastingModal } from 'components/shared'
import useAddress from 'hooks/useAddress'
import useCounterTradesQuery from 'hooks/query/useCounterTradesQuery'
import { AvatarIcon, LunaIcon } from 'assets/icons/mixed'
import { P2PTradingContract } from 'services/blockchain'
import { HumanCoin } from 'types'
import { fromIPFSImageURLtoImageURL } from 'utils/blockchain/ipfs'
import useNameService from 'hooks/useNameService'
import { getNetworkName } from 'utils/blockchain/terraUtils'
import {
	NameLabel,
	NameServiceImage,
	NameServiceImagePlaceholder,
	PreviewImage,
	PreviewImageContainer,
	PreviewNFTsSection,
	TokenChip,
} from './styled'
import {
	ViewCounterOfferModal,
	ViewCounterOfferModalProps,
} from './modals/view-counter-offer-modal'
import WithdrawCancelledCounterModal from './modals/withdraw-cancelled-counter-modal/WithdrawCancelledCounterModal'
import { asStringArray } from 'utils/js/asStringArray'

interface CounterOffersTableProps {
	trade?: Trade
	refetchTrade: () => void
	excludeTopBorder?: boolean
}
function CounterOffersTable({
	excludeTopBorder,
	trade,
	refetchTrade,
}: CounterOffersTableProps) {
	const previewItemsLimit = 5

	const { tradeId, tradeInfo } = trade ?? {}

	const networkName = getNetworkName()

	const {
		items: infiniteData,
		setItems: setInfiniteData,
		loadMore,
		canLoadMore,
		isLastPage,
	} = useCounterTradesQuery(tradeId)

	const updateCounterTrade = async (counterTrade: CounterTrade) => {
		refetchTrade()

		const updatedCounter = await CounterTradesService.getCounterTrade(
			networkName,
			counterTrade.trade.tradeId,
			counterTrade.counterId
		)

		setInfiniteData(
			infiniteData.map(counter =>
				counter.id === updatedCounter.id ? updatedCounter : counter
			)
		)
	}

	const handleApprove = async (counterTrade: CounterTrade) => {
		const fees = await P2PTradingContract.getAcceptedTradeFee({
			counterId: counterTrade.counterId,
			tradeId: counterTrade.trade.tradeId,
		})

		const [, result] = await asyncAction<AcceptCounterOfferModalResult>(
			NiceModal.show(AcceptCounterOfferModal, {
				counterTrade,
				trade,
				fees,
			} as AcceptCounterOfferModalProps)
		)

		if (result) {
			await NiceModal.show(TxBroadcastingModal, {
				transactionAction: P2PTradingContract.acceptTrade(
					counterTrade.counterId,
					counterTrade.trade.tradeId,
					result.comment,
					true
				),
				closeOnFinish: true,
			})

			await Promise.all([
				updateCounterTrade(counterTrade),
				NiceModal.show(OfferAcceptedModal, {
					counterTrade,
					trade,
				}),
			])
		}
	}

	const withdrawCounterTrade = async (counterTrade: CounterTrade) => {
		if (counterTrade?.tradeInfo?.state.includes(TRADE_STATE.Refused)) {
			const [, result] = await asyncAction(
				NiceModal.show(WithdrawCancelledCounterModal, {
					trade,
					counterTrade,
				})
			)

			if (result) {
				await NiceModal.show(TxBroadcastingModal, {
					transactionAction: P2PTradingContract.withdrawAllFromCounter(
						counterTrade.trade.tradeId,
						counterTrade.counterId
					),
					closeOnFinish: true,
				})

				await updateCounterTrade(counterTrade)
				return
			}
		}

		await NiceModal.show(TxBroadcastingModal, {
			transactionAction: P2PTradingContract.withdrawAllFromCounter(
				counterTrade.trade.tradeId,
				counterTrade.counterId
			),
			closeOnFinish: true,
		})

		await updateCounterTrade(counterTrade)
	}

	const cancelCounterTrade = async (counterTrade: CounterTrade) => {
		await NiceModal.show(TxBroadcastingModal, {
			transactionAction: P2PTradingContract.cancelCounterTradeAndWithdraw(
				counterTrade.counterId,
				counterTrade.trade.tradeId
			),
			closeOnFinish: true,
		})

		await updateCounterTrade(counterTrade)
	}

	const handleDeny = async (counterTrade: CounterTrade) => {
		const [, result] = await asyncAction<DenyCounterOfferModalResult>(
			NiceModal.show(DenyCounterOfferModal, {
				counterTrade,
			} as DenyCounterOfferModalProps)
		)

		if (result) {
			await NiceModal.show(TxBroadcastingModal, {
				transactionAction: P2PTradingContract.refuseCounterTrade(
					counterTrade.trade.tradeId,
					counterTrade.counterId,
					result.comment
				),
				closeOnFinish: true,
			})

			await Promise.all([
				updateCounterTrade(counterTrade),
				NiceModal.show(DenyCounterOfferSuccessModal, {
					counterTrade,
				} as DenySuccessModalProps),
			])
		}
	}

	const withdrawAccepted = async (counterTrade: CounterTrade) => {
		await NiceModal.show(TxBroadcastingModal, {
			transactionAction: P2PTradingContract.withdrawAcceptedTrade(
				counterTrade.trade.tradeId
			),
			closeOnFinish: true,
		})

		await updateCounterTrade(counterTrade)
	}

	const confirmCounter = async (counterTrade: CounterTrade) => {
		await NiceModal.show(TxBroadcastingModal, {
			transactionAction: P2PTradingContract.confirmCounterTrade(
				counterTrade?.counterId,
				counterTrade.trade.tradeId
			),
			closeOnFinish: true,
		})

		await updateCounterTrade(counterTrade)
	}

	const { t } = useTranslation(['common', 'trade-listings'])
	const columns: Array<string> = asStringArray(t(
		'trade-listings:counter-offers.table.columns',
		{
			returnObjects: true,
		}
	))

	const myAddress = useAddress()
	const isMyTrade = trade?.tradeInfo?.owner === myAddress

	const nameServiceResolutions = useNameService(
		infiniteData.map(counterTrade => counterTrade?.tradeInfo?.owner ?? '')
	)

	const viewCounterTrade = async (counterTrade: CounterTrade) => {
		await NiceModal.show(ViewCounterOfferModal, {
			counterTrade,
			title: t('trade-listings:view-counter-offer-modal.title'),
		} as ViewCounterOfferModalProps)
	}

	return (
		<div className='flex flex-col pb-[45px] w-full'>
			<Table
				style={
					excludeTopBorder ? { borderTopRightRadius: 0, borderTopLeftRadius: 0 } : {}
				}
			>
				<TableHead>
					<TableHeadRow>
						{columns.map(col => (
							<TableHeadRowCell key={col}>{col}</TableHeadRowCell>
						))}
						<TableHeadRowCell />
					</TableHeadRow>
				</TableHead>
				<TableBody>
					{infiniteData.map((counterTrade, index) => {
						const isMyCounterTrade = counterTrade?.tradeInfo?.owner === myAddress

						const { id, tradeInfo: counterTradeInfo } = counterTrade
						const nfts = (counterTradeInfo.associatedAssets ?? [])
							.filter(x => x.cw721Coin)
							.map(x => x.cw721Coin) as NFT[]

						const coins = (counterTradeInfo.associatedAssets ?? [])
							.filter(x => x.coin)
							.map(x => x.coin) as HumanCoin[]

						const profileImage = nameServiceResolutions[index]?.extension?.image
						const name = nameServiceResolutions[index]?.extension?.name ?? ''

						return (
							<TableBodyRow key={id} onClick={() => viewCounterTrade(counterTrade)}>
								<TableBodyRowCell style={{ verticalAlign: 'top' }}>
									<div className='flex gap-3 flex-1'>
										<NameServiceImagePlaceholder>
											{profileImage ? (
												<NameServiceImage src={fromIPFSImageURLtoImageURL(profileImage)} />
											) : (
												<AvatarIcon width='100%' height='100%' />
											)}
										</NameServiceImagePlaceholder>
										<div>
											<OverflowTip>
												<NameLabel>{name}</NameLabel>
											</OverflowTip>
											<OverflowTip>
												<div>{counterTradeInfo?.owner ?? ''}</div>
											</OverflowTip>
											<OverflowTip>
												<div>
													{`''${
														counterTradeInfo?.additionalInfo?.ownerComment?.comment ?? ''
													}''`}
												</div>
											</OverflowTip>
										</div>
									</div>
								</TableBodyRowCell>
								<TableBodyRowCell>
									<div className='flex flex-1 max-w-[144px] justify-start'>
										<PreviewNFTsSection>
											{nfts.slice(0, previewItemsLimit).map(nft => (
												<PreviewImageContainer
													key={`${nft.collectionAddress}_${nft.tokenId}`}
												>
													{nft.imageUrl?.every(img => img === '') ? (
														<ImagePlaceholder width='18px' height='18px' />
													) : (
														<PreviewImage src={nft.imageUrl ?? []} />
													)}
												</PreviewImageContainer>
											))}
											{(nfts || []).slice(previewItemsLimit).length
												? `+${(nfts || []).slice(previewItemsLimit).length}`
												: ''}
										</PreviewNFTsSection>
									</div>
								</TableBodyRowCell>
								<TableBodyRowCell>
									<div className='flex min-w-[160px] justify-start'>
										{!coins.length && (
											<TokenChip>
												<div className='flex-1 justify-center'>
													<div>-</div>
												</div>
											</TokenChip>
										)}
										{coins.map(({ amount, currency }) => (
											<TokenChip key={JSON.stringify({ amount, currency, id })}>
												<LunaIcon />
												<div>{`${amount} ${currency}`}</div>
											</TokenChip>
										))}
									</div>
								</TableBodyRowCell>
								<TableBodyRowCell>
									<div className='capitalize'>
										{counterTrade.tradeInfo.state}
									</div>
								</TableBodyRowCell>
								<TableBodyRowCell>
									<div className='flex min-w-[100px] justify-start'>
										{moment(counterTradeInfo?.additionalInfo?.time).fromNow()}
									</div>
								</TableBodyRowCell>

								<TableBodyRowCell
									onClick={e => {
										e.stopPropagation()
										e.preventDefault()
									}}
								>
									<div className='flex gap-3'>
										{/* When trade is countered and I am the offerer and counter trade is
										published. 
											* I can refuse/deny counter trade.
											* I can accept/approve trade offer.
										*/}

										{isMyTrade &&
											[TRADE_STATE.Countered].includes(tradeInfo?.state as TRADE_STATE) &&
											!isMyCounterTrade &&
											[TRADE_STATE.Published].includes(counterTrade?.tradeInfo.state) && (
												<>
													<Button
														fullWidth
														variant='primary'
														onClick={() => handleApprove(counterTrade)}
													>
														{t('trade-listings:counter-offers.table.approve')}
													</Button>

													<Button
														onClick={() => handleDeny(counterTrade)}
														variant='secondary'
														fullWidth
													>
														{t('trade-listings:counter-offers.table.deny')}
													</Button>
												</>
											)}
										{/* 
											When trade is not mine, trade is any state, my counter trade is refused (not accepted) or cancelled I can
											* Withdraw my assets from counter trade.
										*/}
										{!isMyTrade &&
											isMyCounterTrade &&
											!counterTrade?.tradeInfo?.assetsWithdrawn &&
											[TRADE_STATE.Refused, TRADE_STATE.Cancelled].includes(
												counterTrade?.tradeInfo?.state
											) && (
												<Button onClick={async () => withdrawCounterTrade(counterTrade)}>
													{t('common:withdraw')}
												</Button>
											)}

										{/* When trade is not mine, in any state, my counter trade is published I can
										 * Cancel and withdraw from counter trade.
										 */}
										{!isMyTrade &&
											isMyCounterTrade &&
											[TRADE_STATE.Published].includes(counterTrade?.tradeInfo?.state) && (
												<Button onClick={async () => cancelCounterTrade(counterTrade)}>
													{t('common:remove')}
												</Button>
											)}

										{isMyTrade &&
											[TRADE_STATE.Accepted].includes(tradeInfo?.state as TRADE_STATE) &&
											!isMyCounterTrade &&
											[TRADE_STATE.Accepted].includes(counterTrade?.tradeInfo?.state) &&
											!counterTrade?.tradeInfo?.assetsWithdrawn && (
												<Button onClick={() => withdrawAccepted(counterTrade)}>
													{t('common:withdraw')}
												</Button>
											)}

										{!isMyTrade &&
											isMyCounterTrade &&
											!counterTrade?.tradeInfo?.assetsWithdrawn &&
											![TRADE_STATE.Accepted].includes(tradeInfo?.state as TRADE_STATE) &&
											[TRADE_STATE.Created].includes(counterTrade?.tradeInfo?.state) && (
												<Button onClick={async () => confirmCounter(counterTrade)}>
													{t('common:publish')}
												</Button>
											)}
									</div>
								</TableBodyRowCell>
							</TableBodyRow>
						)
					})}
				</TableBody>
			</Table>
			<div className='flex mt-3'>
				{canLoadMore && (
					<Button
						disabled={isLastPage}
						fullWidth
						variant='dark'
						onClick={loadMore}
					>
						{t('common:show-more')}
					</Button>
				)}
			</div>
		</div>
	)
}

CounterOffersTable.defaultProps = {
	trade: undefined,
	excludeTopBorder: false,
}

export default CounterOffersTable
