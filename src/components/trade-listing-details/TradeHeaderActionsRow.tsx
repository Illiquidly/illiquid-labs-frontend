import React from 'react'

import NiceModal from '@ebay/nice-modal-react'
import { IconButton } from 'components/trade-listing-details'
import { XShareButton } from 'react-share'
import {
	DeleteOutlineIcon,
	PenOutlineIcon,
	ShareOutlineIcon,
	ArrowLeftIcon,
} from 'assets/icons/mixed'
import {
	EditModal,
	RemoveModal,
	EditModalResult,
	RemoveModalProps,
	RemoveSuccessModal,
} from 'components/trade-listing-details/modals'
import { asyncAction } from 'utils/js/asyncAction'

import { fromUpdateTradeToBlockchain } from 'utils/mappers/fromUpdateTradeToBlockchain'

import { Trade, TRADE_STATE } from 'services/api/tradesService'
import { useRouter } from 'next/router'
import { TxBroadcastingModal } from 'components/shared'
import { useQueryClient } from '@tanstack/react-query'
import useAddress from 'hooks/useAddress'
import { TRADE } from 'constants/useQueryKeys'
import { P2PTradingContract } from 'services/blockchain'
import { Button } from 'components/ui'

import * as ROUTES from 'constants/routes'
import { noop } from 'utils/js/noop'

interface TradeHeaderActionsRowProps {
	trade?: Trade
}

export const TradeHeaderActionsRow = ({
	trade,
}: TradeHeaderActionsRowProps) => {
	const { tradeInfo } = trade ?? {}

	const router = useRouter()

	const queryClient = useQueryClient()

	const editDisabled = ![
		TRADE_STATE.Published,
		TRADE_STATE.Countered,
		TRADE_STATE.Created,
	].includes((tradeInfo?.state as TRADE_STATE) ?? TRADE_STATE.Cancelled)

	const removeDisabled = ![
		TRADE_STATE.Published,
		TRADE_STATE.Countered,
		TRADE_STATE.Created,
	].includes((tradeInfo?.state as TRADE_STATE) ?? TRADE_STATE.Cancelled)

	const myAddress = useAddress()

	const isMyTradeListing = tradeInfo?.owner === myAddress

	const handleEditClick = async () => {
		if (!trade) {
			return
		}
		const initialLookingFor = tradeInfo?.additionalInfo?.lookingFor ?? []
		const initialComment = tradeInfo?.additionalInfo?.ownerComment?.comment ?? ''

		const [, result] = await asyncAction<EditModalResult>(
			NiceModal.show(EditModal, {
				initialLookingFor,
				initialComment,
			})
		)

		if (result) {
			const { newTokensWanted, newNFTsWanted, comment } =
				fromUpdateTradeToBlockchain(result)

			const response = await NiceModal.show(TxBroadcastingModal, {
				transactionAction: P2PTradingContract.updateTrade(
					trade.tradeId,
					comment,
					newTokensWanted,
					newNFTsWanted
				),
				closeOnFinish: true,
			})

			if (response) {
				await queryClient.invalidateQueries({ queryKey: [TRADE] })
			}
		}
	}

	const handleRemoveClick = async () => {
		if (!trade) {
			return
		}
		const [, result] = await asyncAction<RemoveModalProps>(
			NiceModal.show(RemoveModal, {
				tradeId: trade.tradeId,
			})
		)

		if (result) {
			const cancelTradeResponse = await NiceModal.show(TxBroadcastingModal, {
				transactionAction: P2PTradingContract.cancelAndWithdrawTrade(
					Number(result.tradeId)
				),
				closeOnFinish: true,
			})

			if (cancelTradeResponse) {
				await queryClient.invalidateQueries({ queryKey: [TRADE] })
			}

			if (cancelTradeResponse) {
				NiceModal.show(RemoveSuccessModal, {
					tradeId: trade.tradeId,
				})
			}
		}
	}

	const origin =
		typeof window !== 'undefined' && window.location.origin
			? window.location.origin
			: ''

	return (
		<div className='flex mt-[12.5px] sm:mt-6 md:mt-[22px] flex-1 justify-between'>
			<div className='flex justify-start'>
				<Button
					onClick={() => router.push(ROUTES.TRADE_LISTINGS)}
					className='h-10 p-[13px]'
					variant='secondary'
					startIcon={<ArrowLeftIcon />}
				>
					{"Back to Listings"}
				</Button>
			</div>
			{isMyTradeListing && (
				<div className='flex gap-1.5 justify-end'>
					<IconButton disabled={editDisabled} onClick={handleEditClick}>
						<PenOutlineIcon />
						<div className='ml-[9px] hidden md:block'>{"Edit"}</div>
					</IconButton>
					<IconButton disabled={removeDisabled} onClick={handleRemoveClick}>
						<DeleteOutlineIcon />
						<div className='ml-[9px] hidden md:block'>{"Remove"}</div>
					</IconButton>
					<XShareButton
						text={"Checkout my trade on Illiquid Labs"}
						url={`${origin}${router.asPath}`}
					>
						<IconButton onClick={noop}>
							<ShareOutlineIcon />
							<div className='ml-[9px] hidden md:block'>{"Share"}</div>
						</IconButton>
					</XShareButton>
				</div>
			)}
		</div>
	)
}


export default TradeHeaderActionsRow
