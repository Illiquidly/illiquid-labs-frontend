import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalErrorCircleIcon } from 'assets/icons/modal/ModalErrorCircleIcon'
import { CloseButton } from 'components/dialogs/CloseButton'
import { Modal } from 'components/dialogs/Modal'
import { Loader } from 'components/ui/loader/Loader'
import { TxReceipt } from 'modules/transactions/types'
import { getShortText } from 'utils/js/getShortText'
import { useTxProgress } from './useTxProgress'

const TX_ID_LETTERS = 6

interface FailedProps {
	reason: string
	onClose: () => void
}

/** Why a transaction was rejected, by the user or by the chain. */
const Failed = ({ reason, onClose }: FailedProps) => (
	<div className='flex flex-col'>
		<div className='flex items-center justify-between'>
			<div className='flex h-11 w-11 items-center justify-center rounded-full bg-white/10'>
				<ModalErrorCircleIcon width='19.2px' height='19.2px' />
			</div>
			<CloseButton className='size-10 bg-dark500' onClick={onClose} />
		</div>
		<div className='mt-2 text-2xl font-semibold leading-[34px] text-gray1000'>
			Failed
		</div>
		<div className='mt-3 break-words text-base leading-6 text-gray700'>
			{reason}
		</div>
	</div>
)

interface PendingProps {
	/** Missing while the user still has to sign. */
	receipt?: TxReceipt
	onClose: () => void
}

/** Waits for the signature first, then for the transaction to be in a block. */
const Pending = ({ receipt, onClose }: PendingProps) => (
	<div className='flex flex-col'>
		{!receipt && (
			<div className='flex items-center justify-end'>
				<CloseButton className='size-10 bg-dark500' onClick={onClose} />
			</div>
		)}
		<div className='mt-12 flex justify-center'>
			<Loader
				size={28}
				loadingText={receipt ? 'Processing...' : 'Waiting for Terra Station...'}
			/>
		</div>
		{receipt && (
			<a
				href={receipt.txTerraFinderUrl}
				target='_blank'
				rel='noreferrer'
				className='mt-3 flex cursor-pointer justify-center rounded bg-dark400 px-3 py-1 text-xs leading-5 text-gray1000 underline'
			>
				{getShortText(receipt.txId, TX_ID_LETTERS)}
			</a>
		)}
	</div>
)

interface Props {
	transaction: Promise<TxReceipt>
}

/** Progress of a transaction. Opened by `broadcastTransaction`. */
const TxBroadcastingModal = NiceModal.create(({ transaction }: Props) => {
	const modal = useModal()
	const { receipt, failureReason } = useTxProgress(transaction)

	return (
		<Modal label='Transaction status'>
			<div className='flex min-h-full w-full items-center justify-center rounded-xl bg-black/70 p-4'>
				<div className='relative mt-20 flex max-w-[384px] flex-1 flex-col overflow-hidden rounded-xl border border-white/10 bg-dark100 px-6 pb-7 pt-6 shadow-[0px_2px_4px_-1px_rgba(0,0,0,0.06),0px_4px_6px_-1px_rgba(0,0,0,0.08)]'>
					{failureReason ? (
						<Failed reason={failureReason} onClose={modal.remove} />
					) : (
						<Pending receipt={receipt} onClose={modal.remove} />
					)}
				</div>
			</div>
		</Modal>
	)
})

export default TxBroadcastingModal
