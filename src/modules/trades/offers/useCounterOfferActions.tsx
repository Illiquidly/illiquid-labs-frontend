import { ModalErrorCircleIcon } from 'assets/icons/modal/ModalErrorCircleIcon'
import { ConfirmModal, MessageModal } from 'components/dialogs/lazyModals'
import { openModal } from 'components/dialogs/openModal'
import { FormField } from 'components/form/FormField'
import { TextArea } from 'components/ui/TextArea'
import { DASHBOARD, TRADE_LISTINGS } from 'constants/routes'
import { OfferAction } from 'modules/offers/OfferActions'
import { CounterTrade } from 'modules/trades/api/counterTradesService'
import { TRADE_STATE } from 'modules/trades/api/tradeInfo'
import { Trade } from 'modules/trades/api/tradesService'
import { P2PTradingContract } from 'modules/trades/contract/p2pTrading'
import { useTradeTransaction } from 'modules/trades/useTradeTransaction'
import { TxReceipt } from 'modules/transactions/types'
import { useAddress } from 'modules/wallet/useAddress'
import { getShortText } from 'utils/js/getShortText'
import { AcceptOfferPreview } from './AcceptOfferPreview'
import { getCounterOfferPermissions } from './getCounterOfferPermissions'

const ADDRESS_LETTERS = 8

/** What the owner of a trade, or the maker of an offer on it, can do with that offer. */
export const useCounterOfferActions = (trade: Trade) => {
	const myAddress = useAddress()
	const sendTransaction = useTradeTransaction()
	const { tradeId } = trade

	const runTransaction = (
		{ counterId }: CounterTrade,
		send: () => Promise<TxReceipt>,
	) => sendTransaction({ tradeId, counterId, send })

	const approve = async (offer: CounterTrade) => {
		const ownerName = getShortText(offer.tradeInfo.owner, ADDRESS_LETTERS)
		const fee = await P2PTradingContract.getAcceptedTradeFee({
			counterId: offer.counterId,
			tradeId,
		})

		const comment = await openModal(ConfirmModal, {
			title: 'Accept counter offer',
			message: `Are you sure you’d like to accept the offer from ${ownerName} ?`,
			details: 'Feel free to include a message. How exciting!',
			hasComment: true,
			cancelLabel: 'Back to Listing',
			submitLabel: 'Accept Offer',
			children: <AcceptOfferPreview trade={trade} offer={offer} fee={fee} />,
		})

		await runTransaction(offer, () =>
			P2PTradingContract.acceptTrade(offer.counterId, tradeId, comment, true),
		)

		openModal(MessageModal, {
			title: 'Offer Accepted',
			message: `Congratulations! You’ve accepted ${ownerName} offer!`,
			secondaryAction: { label: 'Back to Listing' },
			primaryAction: { label: 'Go to Dashboard', href: DASHBOARD },
		})
	}

	const deny = async (offer: CounterTrade) => {
		const ownerName = getShortText(offer.tradeInfo.owner, ADDRESS_LETTERS)

		const comment = await openModal(ConfirmModal, {
			title: 'Deny counter offer',
			message: `Are you sure you’d like to deny the offer from ${ownerName} ?`,
			details:
				'If you’d like the user to revise their offer, include a message below. They’ll be notified and be able to submit a new offer.',
			confirmationLabel: 'Yes, I’m sure I’d like to deny the offer',
			hasComment: true,
			cancelLabel: 'Back to Listing',
			submitLabel: 'Deny Offer',
		})

		await runTransaction(offer, () =>
			P2PTradingContract.refuseCounterTrade(tradeId, offer.counterId, comment),
		)

		openModal(MessageModal, {
			title: 'Offer denial sent',
			message: `${ownerName} has been notified that you’ve denied their offer.`,
			details:
				'They may follow-up with another counter, so keep your eyes peeled!',
			secondaryAction: { label: 'View All Listings', href: TRADE_LISTINGS },
			primaryAction: { label: 'Go To Listing' },
		})
	}

	const withdraw = async (offer: CounterTrade) => {
		const { state, additionalInfo } = offer.tradeInfo

		if (state === TRADE_STATE.Refused) {
			const ownerName = getShortText(trade.tradeInfo.owner, ADDRESS_LETTERS)

			await openModal(ConfirmModal, {
				title: 'Offer Denied',
				icon: <ModalErrorCircleIcon />,
				message: `${ownerName} denied your offer!`,
				details: 'You can withdraw your offer.',
				children: (
					<FormField id='reason' label={`${ownerName}'s comment`}>
						<TextArea
							id='reason'
							disabled
							value={additionalInfo.traderComment?.comment ?? ''}
						/>
					</FormField>
				),
				cancelLabel: 'Back to Listing',
				submitLabel: 'Withdraw offer',
			})
		}

		await runTransaction(offer, () =>
			P2PTradingContract.withdrawAllFromCounter(tradeId, offer.counterId),
		)
	}

	const remove = (offer: CounterTrade) =>
		runTransaction(offer, () =>
			P2PTradingContract.cancelCounterTradeAndWithdraw(offer.counterId, tradeId),
		)

	const withdrawFromTrade = (offer: CounterTrade) =>
		runTransaction(offer, () => P2PTradingContract.withdrawAcceptedTrade(tradeId))

	const publish = (offer: CounterTrade) =>
		runTransaction(offer, () =>
			P2PTradingContract.confirmCounterTrade(offer.counterId, tradeId),
		)

	const getActions = (offer: CounterTrade): OfferAction[] => {
		const permissions = getCounterOfferPermissions(trade, offer, myAddress)

		return [
			{
				label: 'Approve',
				isAllowed: permissions.canReview,
				fullWidth: true,
				onClick: () => approve(offer),
			},
			{
				label: 'Deny',
				isAllowed: permissions.canReview,
				fullWidth: true,
				variant: 'secondary',
				onClick: () => deny(offer),
			},
			{
				label: 'Withdraw',
				isAllowed: permissions.canWithdrawFromTrade,
				onClick: () => withdrawFromTrade(offer),
			},
			{
				label: 'Withdraw',
				isAllowed: permissions.canWithdraw,
				onClick: () => withdraw(offer),
			},
			{
				label: 'Remove',
				isAllowed: permissions.canRemove,
				onClick: () => remove(offer),
			},
			{
				label: 'Publish',
				isAllowed: permissions.canPublish,
				onClick: () => publish(offer),
			},
		]
	}

	return { getActions }
}
