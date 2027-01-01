import React from 'react'
import NiceModal from '@ebay/nice-modal-react'
import { useQueryClient } from '@tanstack/react-query'

import { IconButton } from 'components/listing-details'
import { XShareButton } from 'react-share'
import {
	DeleteOutlineIcon,
	PenOutlineIcon,
	ShareOutlineIcon,
	ArrowLeftIcon,
} from 'assets/icons/mixed'

import { useRouter } from 'next/router'
import useAddress from 'hooks/useAddress'
import { Loan, LOAN_STATE } from 'services/api/loansService'
import { asyncAction } from 'utils/js/asyncAction'
import { TxBroadcastingModal } from 'components/shared'
import { LoansContract } from 'services/blockchain'
import { LOAN } from 'constants/useQueryKeys'
import { BLOCKS_PER_DAY } from 'constants/core'
import { Button } from 'components/ui'
import * as ROUTES from 'constants/routes'
import {
	EditModal,
	RemoveModal,
	RemoveModalProps,
	RemoveSuccessModal,
} from './modals'
import { EditModalProps, EditModalResult } from './modals/edit-modal/EditModal'
import { noop } from 'utils/js/noop'

interface LoanHeaderActionsRowProps {
	loan?: Loan
}

export const LoanHeaderActionsRow = ({ loan }: LoanHeaderActionsRowProps) => {
	const { loanInfo, borrower } = loan ?? {}

	const router = useRouter()

	const queryClient = useQueryClient()

	const editDisabled = ![LOAN_STATE.Published].includes(
		loanInfo?.state as LOAN_STATE
	)

	const removeDisabled = ![LOAN_STATE.Published].includes(
		loanInfo?.state as LOAN_STATE
	)

	const handleRemoveClick = async () => {
		if (!loan) {
			return
		}
		const [, result] = await asyncAction<RemoveModalProps>(
			NiceModal.show(RemoveModal, {
				loanId: loan.loanId,
			})
		)

		if (result) {
			const cancelLoanResponse = await NiceModal.show(TxBroadcastingModal, {
				transactionAction: LoansContract.cancelLoanListing(loan.loanId),
				closeOnFinish: true,
			})

			if (cancelLoanResponse) {
				await queryClient.invalidateQueries({ queryKey: [LOAN] })

				NiceModal.show(RemoveSuccessModal)
			}
		}
	}

	const handleEditClick = async () => {
		if (!loan) {
			return
		}

		const initialTokenName = 'Luna'
		const initialInterestRate = String(loan?.loanInfo?.terms?.interestRate ?? 0)
		const initialTokenAmount = String(
			loan?.loanInfo?.terms?.principle?.amount ?? 0
		)
		const initialLoanPeriod = String(
			loan?.loanInfo?.terms?.durationInBlocks / BLOCKS_PER_DAY
		)

		const initialComment = loan?.loanInfo?.comment ?? ''

		const [, result] = await asyncAction<EditModalResult>(
			NiceModal.show(EditModal, {
				initialTokenName,
				initialInterestRate,
				initialTokenAmount,
				initialLoanPeriod,
				initialComment,
			} as EditModalProps)
		)

		if (result) {
			const { loanPeriod, interestRate, tokenAmount, comment } = result
			const modifyRaffleResponse = await NiceModal.show(TxBroadcastingModal, {
				transactionAction: LoansContract.modifyLoanListing(
					loan.loanId,
					loanPeriod,
					interestRate,
					tokenAmount,
					comment
				),
				closeOnFinish: true,
			})

			if (modifyRaffleResponse) {
				await queryClient.invalidateQueries({ queryKey: [LOAN] })
			}
		}
	}

	const myAddress = useAddress()

	const isMyLoanListing = borrower === myAddress

	const origin =
		typeof window !== 'undefined' && window.location.origin
			? window.location.origin
			: ''

	return (
		<div className='flex mt-[12.5px] sm:mt-6 md:mt-[22px] flex-1 justify-between'>
			<div className='flex justify-start'>
				<Button
					onClick={() => router.push(ROUTES.LOAN_LISTINGS)}
					className='h-10 p-[13px]'
					variant='secondary'
					startIcon={<ArrowLeftIcon />}
				>
					{"Back to Listings"}
				</Button>
			</div>
			{isMyLoanListing && (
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
						text={"Checkout my loan on Illiquid Labs"}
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


export default LoanHeaderActionsRow
