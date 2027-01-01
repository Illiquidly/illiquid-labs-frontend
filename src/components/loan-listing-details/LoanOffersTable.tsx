import {
	Table,
	TableHead,
	TableHeadRow,
	TableHeadRowCell,
	TableBody,
	TableBodyRow,
	TableBodyRowCell,
	OverflowTip,
	Button,
} from 'components/ui'
import { useTranslation } from 'next-i18next/pages'

import NiceModal from '@ebay/nice-modal-react'
import { AvatarIcon, LunaIcon } from 'assets/icons/mixed'
import moment from 'moment'
import { Loan, LOAN_STATE } from 'services/api/loansService'
import {
	LoanOffer,
	LoanOffersService,
	OFFER_STATE,
} from 'services/api/loansOffersService'
import useAddress from 'hooks/useAddress'
import useLoanOffersQuery from 'hooks/query/useLoanOffersQuery'
import { TxBroadcastingModal } from 'components/shared'
import { LoansContract } from 'services/blockchain'
import { BLOCKS_PER_DAY } from 'constants/core'
import useNameService from 'hooks/useNameService'
import { fromIPFSImageURLtoImageURL } from 'utils/blockchain/ipfs'
import { getNetworkName } from 'utils/blockchain/terraUtils'
import {
	NameLabel,
	NameServiceImage,
	NameServiceImagePlaceholder,
	TokenChip,
} from './styled'
import { asStringArray } from 'utils/js/asStringArray'

interface LoanOffersTableProps {
	loan?: Loan
	excludeTopBorder?: boolean
	refetchLoan: () => void
}
function LoanOffersTable({
	loan,
	excludeTopBorder,
	refetchLoan,
}: LoanOffersTableProps) {
	const { t } = useTranslation(['common', 'loan-listings'])
	const networkName = getNetworkName()
	const myAddress = useAddress()

	const columns: Array<string> = asStringArray(t('loan-listings:loan-offers.table.columns', {
		returnObjects: true,
	}))

	const { loanId, borrower } = loan ?? {}

	const {
		items: infiniteData,
		setItems: setInfiniteData,
		loadMore,
		canLoadMore,
		isLastPage,
	} = useLoanOffersQuery(loanId, borrower)

	const updateLoanOffer = async (offer: LoanOffer) => {
		refetchLoan()

		const updatedOffer = await LoanOffersService.getLoanOffer(
			networkName,
			offer.globalOfferId
		)

		setInfiniteData(
			infiniteData.map(loanOffer =>
				loanOffer.id === updatedOffer.id ? updatedOffer : loanOffer
			)
		)
	}

	const withdrawOffer = async (offer: LoanOffer) => {
		await NiceModal.show(TxBroadcastingModal, {
			transactionAction: LoansContract.withdrawRefusedOffer(offer?.globalOfferId),
			closeOnFinish: true,
		})

		await updateLoanOffer(offer)
	}

	const handleApprove = async (offer: LoanOffer) => {
		await NiceModal.show(TxBroadcastingModal, {
			transactionAction: LoansContract.acceptOffer(offer?.globalOfferId),
			closeOnFinish: true,
		})

		await updateLoanOffer(offer)
	}

	const handleDeny = async (offer: LoanOffer) => {
		await NiceModal.show(TxBroadcastingModal, {
			transactionAction: LoansContract.refuseOffer(offer?.globalOfferId),
			closeOnFinish: true,
		})

		await updateLoanOffer(offer)
	}

	const cancelOffer = async (offer: LoanOffer) => {
		await NiceModal.show(TxBroadcastingModal, {
			transactionAction: LoansContract.cancelOffer(offer?.globalOfferId),
			closeOnFinish: true,
		})

		await updateLoanOffer(offer)
	}

	const nameServiceResolutions = useNameService(
		infiniteData.map(o => o?.offerInfo?.lender ?? '')
	)

	const isMyLoan = loan?.borrower === myAddress

	return (
		<div className='flex flex-col pb-[45px] w-full'>
			<Table
				style={
					excludeTopBorder ? { borderTopRightRadius: 0, borderTopLeftRadius: 0 } : {}
				}
			>
				<TableHead>
					<TableHeadRow>
						{(columns || []).map(col => (
							<TableHeadRowCell key={col}>{col}</TableHeadRowCell>
						))}
						<TableHeadRowCell />
					</TableHeadRow>
				</TableHead>
				<TableBody>
					{(infiniteData ?? []).map((offer, index) => {
						const isMyOffer = offer?.offerInfo?.lender === myAddress

						const profileImage = nameServiceResolutions[index]?.extension?.image
						const name = nameServiceResolutions[index]?.extension?.name ?? ''

						return (
							<TableBodyRow key={offer.id}>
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
												<div>{offer?.offerInfo?.lender ?? ''}</div>
											</OverflowTip>
											<OverflowTip>
												<div>{`''${offer?.offerInfo?.comment ?? ''}''`}</div>
											</OverflowTip>
										</div>
									</div>
								</TableBodyRowCell>
								<TableBodyRowCell>
									<div className='flex justify-start min-w-[160px]'>
										<TokenChip>
											<div className='flex-1 justify-center'>
												{offer?.offerInfo?.terms?.principle?.amount ? (
													<div className='flex'>
														<div className='flex mr-[2px] items-center'>
															{`${offer?.offerInfo?.terms?.principle?.amount} ${offer?.offerInfo?.terms?.principle?.currency}`}
														</div>
														<LunaIcon />
													</div>
												) : (
													<div>-</div>
												)}
											</div>
										</TokenChip>
									</div>
								</TableBodyRowCell>
								<TableBodyRowCell>
									<div className='flex min-w-[40px]'>
										{t('common:percentage', {
											value: offer?.offerInfo?.terms?.interestRate,
										})}
									</div>
								</TableBodyRowCell>
								<TableBodyRowCell>
									<div className='flex min-w-[80px]'>
										{t('loan-listings:days', {
											count: Math.floor(
												offer?.offerInfo?.terms?.durationInBlocks / BLOCKS_PER_DAY
											),
										})}
									</div>
								</TableBodyRowCell>

								<TableBodyRowCell>
									<div className='flex min-w-[60px]'>{offer?.offerInfo?.state}</div>
								</TableBodyRowCell>
								<TableBodyRowCell>
									<div className='flex justify-start min-w-[90px]'>
										{moment(offer?.offerInfo.listDate).fromNow()}
									</div>
								</TableBodyRowCell>
								<TableBodyRowCell>
									{/* 
											When loan is not mine, loan is any state, my offer is refused (not accepted) or cancelled I can
											* Withdraw my assets from offer.
										*/}
									{!isMyLoan &&
										isMyOffer &&
										[OFFER_STATE.Refused].includes(offer?.offerInfo?.state) &&
										offer?.offerInfo?.depositedFunds && (
											<Button onClick={async () => withdrawOffer(offer)}>
												{t('common:withdraw')}
											</Button>
										)}

									{/* When loan is published and I am the borrower and offer is
										published. 
											* I can refuse/deny loan offer.
											* I can accept/approve loan offer.
										*/}

									{isMyLoan &&
										[LOAN_STATE.Published].includes(
											loan?.loanInfo?.state as LOAN_STATE
										) &&
										!isMyOffer &&
										[OFFER_STATE.Published].includes(offer?.offerInfo.state) && (
											<div className='flex gap-2'>
												<Button variant='primary' onClick={() => handleApprove(offer)}>
													{t('loan-listings:loan-offers.table.approve')}
												</Button>

												<Button onClick={() => handleDeny(offer)} variant='secondary'>
													{t('loan-listings:loan-offers.table.deny')}
												</Button>
											</div>
										)}

									{/* {
										I can cancel offer if in published state and It's not my loan
										I's my offer
									} */}
									{!isMyLoan &&
										isMyOffer &&
										[OFFER_STATE.Published].includes(offer?.offerInfo?.state) && (
											<Button onClick={async () => cancelOffer(offer)}>
												{t('common:remove')}
											</Button>
										)}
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

LoanOffersTable.defaultProps = {
	loan: undefined,
	excludeTopBorder: false,
}

export default LoanOffersTable
