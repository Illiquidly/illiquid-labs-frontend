import { yupResolver } from '@hookform/resolvers/yup'
import { Resolver, useForm } from 'react-hook-form'

import { CounterOfferPreview } from 'app/trade-counter/CounterOfferPreview'
import { TradeCounterValidationSchema } from 'app/trade-counter/tradeCounterSchema'
import { getCounterOfferFee } from 'app/trade-counter/utils/getCounterOfferFee'
import { ConfirmModal } from 'components/dialogs/lazyModals'
import { openModal } from 'components/dialogs/openModal'
import { DEFAULT_TOKEN_NAME } from 'constants/core'
import { getTradeUrl, TRADE_LISTINGS } from 'constants/routes'
import { showOfferSent } from 'modules/offers/showOfferSent'
import { Trade } from 'modules/trades/api/tradesService'
import { P2PTradingContract } from 'modules/trades/contract/p2pTrading'
import { TradeCounterFormValues } from 'modules/trades/types'
import { useTradeTransaction } from 'modules/trades/useTradeTransaction'

/** Form for a counter offer. Submitting it opens the review, then sends the offer. */
export const useTradeCounterForm = (trade: Trade) => {
	const runTransaction = useTradeTransaction()
	const { tradeId, tradeInfo } = trade
	const listingHref = getTradeUrl(tradeId)

	const formMethods = useForm<TradeCounterFormValues>({
		mode: 'all',
		resolver: yupResolver(
			TradeCounterValidationSchema,
		) as unknown as Resolver<TradeCounterFormValues>,
		defaultValues: { selectedNFTs: [], tokenName: DEFAULT_TOKEN_NAME },
	})

	const sendOffer = async (offer: TradeCounterFormValues) => {
		const fee = await getCounterOfferFee(tradeId, offer)

		await openModal(ConfirmModal, {
			title: 'Submit counter offer',
			message:
				'You’ll be able to remove your offer but only if it’s not accepted by the listing owner.',
			hasLargeTitle: true,
			link: { label: 'Back to Listing', href: listingHref },
			cancelLabel: 'Edit Offer',
			submitLabel: 'Submit Offer',
			children: <CounterOfferPreview trade={trade} offer={offer} fee={fee} />,
		})

		await runTransaction({
			tradeId,
			send: () =>
				P2PTradingContract.listCounterTradeOffer({
					tradeId,
					comment: offer.comment,
					cw721Tokens: offer.selectedNFTs,
					amountNative: offer.tokenAmount,
				}),
		})

		formMethods.reset()
		showOfferSent({
			owner: tradeInfo.owner,
			listingsHref: TRADE_LISTINGS,
			listingHref,
		})
	}

	return { formMethods, handleSubmit: formMethods.handleSubmit(sendOffer) }
}
