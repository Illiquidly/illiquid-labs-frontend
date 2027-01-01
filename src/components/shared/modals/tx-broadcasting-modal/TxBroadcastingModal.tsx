import React from 'react'
import { useTranslation } from 'next-i18next/pages'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import {
	ModalCloseIcon,
	ModalErrorCircleIcon,
	ModalSuccessCircleIcon,
} from 'assets/icons/modal'
import { noop } from 'lodash'

import { Button, Loader, Modal } from 'components/ui'

import parseTxError from 'utils/blockchain/parseTxError'
import { useBroadcastingTx } from 'hooks'
import { TxReceipt } from 'services/blockchain/blockchain.interface'
import { asyncAction } from 'utils/js/asyncAction'
import getShortText from 'utils/js/getShortText'
import { AxiosError } from 'axios'

export interface TxBroadcastingModalProps {
	transactionAction: Promise<TxReceipt>
	closeOnFinish?: boolean
}

interface TxBroadcastingErrorProps {
	errorMessage: string
	// onTryAgain: () => void
	onClose: () => void
}

const txCloseButtonClassName =
	'inline-flex items-center justify-center rounded-full bg-dark500 p-1'

const TxBroadcastingError = ({
	errorMessage,
	// onTryAgain,
	onClose,
}: TxBroadcastingErrorProps) => {
	const { t } = useTranslation(['common'])
	return (
		<div className='flex flex-col'>
			<div className='flex items-center justify-between'>
				<div className='flex h-11 w-11 items-center justify-center rounded-full bg-[rgba(255,255,255,0.1)]'>
					<ModalErrorCircleIcon width='19.2px' height='19.2px' />
				</div>
				<button type='button' className={txCloseButtonClassName} onClick={onClose}>
					<ModalCloseIcon />
				</button>
			</div>
			<div className='mt-2 flex'>
				<div className="font-['Inter'] text-2xl font-semibold not-italic leading-[34px] text-gray1000">
					{t('common:failed')}
				</div>
			</div>
			<div className='mt-3 flex'>
				<div className="break-words font-['Inter'] text-base font-normal not-italic leading-6 text-gray700">
					{errorMessage}
				</div>
			</div>
			{/* <Flex sx={{ mt: '20px' }}>
				<Button fullWidth onClick={onTryAgain}>
					{t('common:try-again')}
				</Button>
			</Flex> */}
		</div>
	)
}

interface TxBroadcastingProcessingProps {
	txHash?: string
	terraFinderUrl?: string
	onClose?: () => void
}

const TxBroadcastingProcessing = ({
	txHash,
	terraFinderUrl,
	onClose,
}: TxBroadcastingProcessingProps) => {
	const { t } = useTranslation(['common'])
	return (
		<div className='flex flex-col'>
			{!txHash && (
				<div className='flex items-center justify-end'>
					<button type='button' className={txCloseButtonClassName} onClick={onClose}>
						<ModalCloseIcon />
					</button>
				</div>
			)}
			<div className='mt-12 flex justify-center'>
				<Loader
					size={28}
					loadingText={
						txHash ? t('common:processing') : t('common:waiting-for-terra-station')
					}
				/>
			</div>
			{txHash && (
				<div className='mt-3 flex'>
					<div
						className='flex w-full cursor-pointer flex-row items-center justify-center rounded bg-dark400 px-3 py-1'
						onClick={() => window.open(terraFinderUrl, '_blank')}
					>
						<div className="cursor-pointer font-['Inter'] text-xs font-normal not-italic leading-5 text-gray1000 underline">
							{getShortText(txHash, 6)}
						</div>
					</div>
				</div>
			)}
		</div>
	)
}

TxBroadcastingProcessing.defaultProps = {
	txHash: '',
	terraFinderUrl: '',
	onClose: noop,
}

interface TxBroadcastingCompleteProps {
	txHash: string
	fee: string
	terraFinderUrl: string
	onDone: () => void
}

const TxBroadcastingComplete = ({
	onDone,
	txHash,
	terraFinderUrl,
	fee,
}: TxBroadcastingCompleteProps) => {
	const { t } = useTranslation(['common'])
	return (
		<div className='flex flex-col'>
			<div className='flex items-center justify-between'>
				<div className='flex h-11 w-11 items-center justify-center rounded-full bg-success400'>
					<ModalSuccessCircleIcon width='20px' height='20px' />
				</div>
				<button type='button' className={txCloseButtonClassName} onClick={onDone}>
					<ModalCloseIcon />
				</button>
			</div>
			<div className='mt-2 flex'>
				<div className="font-['Inter'] text-2xl font-semibold not-italic leading-[34px] text-gray1000">
					{t('common:complete')}
				</div>
			</div>

			<div className='mt-7 flex'>
				<div className='flex h-px w-full bg-[rgba(255,255,255,0.1)]' />
			</div>

			<div className='mt-2 flex justify-between'>
				<div className="font-['Inter'] text-base font-medium not-italic leading-6 text-dark500">
					{t('common:tx-hash')}
				</div>
				<div
					className="cursor-pointer font-['Inter'] text-base font-normal not-italic leading-6 text-primary100 underline"
					onClick={() => window.open(terraFinderUrl, '_blank')}
				>
					{getShortText(txHash, 6)}
				</div>
			</div>

			<div className='mt-2 flex justify-between'>
				<div className="font-['Inter'] text-base font-medium not-italic leading-6 text-gray1000">
					{t('common:fee')}
				</div>
				<div className="font-['Inter'] text-base font-medium not-italic leading-6 text-gray1000">
					{fee}
				</div>
			</div>

			<div className='mt-5 flex'>
				<Button fullWidth onClick={onDone}>
					{t('common:done')}
				</Button>
			</div>
		</div>
	)
}

const TxBroadcastingModal = NiceModal.create(
	({ transactionAction, closeOnFinish = false }: TxBroadcastingModalProps) => {
		const modal = useModal()

		const [txReceipt, setTxReceipt] = React.useState<TxReceipt | null>(null)
		const [error, setError] = React.useState<string>('')

		const [data, setData] = React.useState<unknown>(null)

		const closeResolveModal = (resolveData?: any) => {
			modal.resolve(resolveData || data)
			modal.remove()
		}

		const onSuccessBroadcast = async (responseData: any) => {
			setData({ ...responseData, ...txReceipt })

			if (closeOnFinish) {
				closeResolveModal({ ...responseData, ...txReceipt })
			}
		}

		const { setLoading, loading } = useBroadcastingTx(
			txReceipt?.txId,
			onSuccessBroadcast
		)

		const executeBlockchain = async () => {
			setLoading({ ...loading, send: true })
			const [txError, txResponse] = await asyncAction<TxReceipt>(transactionAction)

			if (txResponse) {
				setTxReceipt(txResponse)
			}
			if (txError) {
				setError(parseTxError(txError as AxiosError<{ message?: string }>))
			}
			setLoading({ ...loading, send: false })
		}

		React.useEffect(() => {
			executeBlockchain()
		}, [])

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<div className='flex min-h-full w-full items-center justify-center rounded-xl bg-[rgba(0,0,0,0.7)] p-4'>
					<div className='relative mt-20 flex max-w-[384px] flex-1 flex-col overflow-hidden rounded-xl border border-[rgba(255,255,255,0.1)] bg-dark100 px-6 pb-7 pt-6 shadow-[0px_2px_4px_-1px_rgba(0,0,0,0.06),0px_4px_6px_-1px_rgba(0,0,0,0.08)]'>
						{error && !loading.broadcasting && !loading.send && (
							<TxBroadcastingError
								// onTryAgain={executeBlockchain}
								errorMessage={error}
								onClose={modal.remove}
							/>
						)}
						{(loading.send || loading.broadcasting) && (
							<TxBroadcastingProcessing
								txHash={txReceipt?.txId}
								terraFinderUrl={txReceipt?.txTerraFinderUrl}
								onClose={modal.remove}
							/>
						)}
						{!loading.send && !loading.broadcasting && !error && txReceipt?.txId && (
							<TxBroadcastingComplete
								txHash={txReceipt?.txId}
								terraFinderUrl={txReceipt.txTerraFinderUrl}
								fee={txReceipt.txFee}
								onDone={closeResolveModal}
							/>
						)}
					</div>
				</div>
			</Modal>
		)
	}
)
export default TxBroadcastingModal
