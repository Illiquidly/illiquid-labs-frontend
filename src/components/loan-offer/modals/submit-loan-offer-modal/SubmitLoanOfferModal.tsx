import React from 'react'
import { useTranslation } from 'next-i18next/pages'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon } from 'assets/icons/modal'

import { Button, Modal } from 'components/ui'

import * as ROUTES from 'constants/routes'
import { useRouter } from 'next/router'
import {
	ModalLayoutContainer,
	OnlyMobileAndTablet,
	OnlyOnDesktop,
} from 'components/layout'
import { NFT } from 'services/api/walletNFTsService'
import ImagePlaceholder from 'assets/images/ImagePlaceholder'

import { LunaIcon } from 'assets/icons/mixed'

import { Loan } from 'services/api/loansService'
import {
	HorizontalLoanLine,
	VerticalLoanLine,
} from 'components/loan-listing-details'
import {
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	Title,
	Subtitle,
	Grid,
	PreviewImageContainer,
	PreviewImage,
	OfferCard,
	OfferCardTitle,
	OfferCardSubtitle,
} from './SubmitLoanOfferModal.styled'
import { ModalCloseButton } from 'components/listing-modals'

export interface SubmitLoanOfferModalProps {
	loan: Loan
	tokenAmount: string
	tokenName: string
	interestRate: string
	loanPeriod: string
}
const SubmitLoanOfferModal = NiceModal.create(
	({
		loan,
		tokenAmount,
		tokenName,
		interestRate,
		loanPeriod,
	}: SubmitLoanOfferModalProps) => {
		const modal = useModal()

		const { t } = useTranslation(['common', 'loan-listings'])


		const router = useRouter()

		const loanNFTs = React.useMemo(
			() =>
				(loan?.loanInfo?.associatedAssets ?? [])
					.filter(({ cw721Coin }) => cw721Coin)
					.map(({ cw721Coin }) => cw721Coin as NFT),
			[loan]
		)

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								{t('loan-listings:submit-loan-offer-modal.title')}
								<ModalCloseButton onClick={modal.remove}>
								<ModalCloseIcon />
							</ModalCloseButton>
							</ModalHeader>
							<ModalBody>
								<div>
									<Title>{t('loan-listings:submit-loan-offer-modal.question')}</Title>
									<Subtitle>
										{t('loan-listings:submit-loan-offer-modal.answer')}
									</Subtitle>
								</div>

								<div className='flex flex-col sm:flex-col md:flex-row'>
									<div className='flex-1'>
										<Title>
											{t('loan-listings:submit-loan-offer-modal.counter-offer')}
										</Title>
										<div className='flex flex-col gap-2'>
											<OfferCard>
												<OfferCardTitle>
													{t('loan-listings:submit-loan-offer-modal.loan-period')}
												</OfferCardTitle>
												<OfferCardSubtitle>
													{t('loan-listings:days', {
														count: +loanPeriod,
													})}
												</OfferCardSubtitle>
											</OfferCard>

											<OfferCard>
												<OfferCardTitle>
													{t('loan-listings:submit-loan-offer-modal.loan-amount')}
												</OfferCardTitle>
												<OfferCardSubtitle>
													<div className='flex'>
														{t('loan-listings:submit-loan-offer-modal.loan-currency', {
															tokenAmount: Number(tokenAmount).toFixed(3),
															tokenName,
														})}
														<div className='ml-2'>
															<LunaIcon />
														</div>
													</div>
												</OfferCardSubtitle>
											</OfferCard>

											<OfferCard>
												<OfferCardTitle>
													{t('loan-listings:submit-loan-offer-modal.interest')}
												</OfferCardTitle>
												<OfferCardSubtitle>
													{t('loan-listings:submit-loan-offer-modal.interest-description', {
														apr: interestRate,
														amount: (+interestRate / 100) * +tokenAmount,
														tokenName,
													})}
												</OfferCardSubtitle>
											</OfferCard>
										</div>
									</div>
									<OnlyMobileAndTablet>
										<HorizontalLoanLine />
									</OnlyMobileAndTablet>
									<OnlyOnDesktop>
										<VerticalLoanLine />
									</OnlyOnDesktop>
									<div className='flex flex-col flex-1'>
										<Title>
											{t('loan-listings:submit-loan-offer-modal.nft-collateral')}
										</Title>
										<Grid>
											{loanNFTs.map(nft => (
												<PreviewImageContainer
													key={`${nft.collectionAddress}_${nft.tokenId}`}
												>
													{nft?.imageUrl?.every(img => img === '') ? (
														<div className='flex max-w-[61px] max-h-[61px]'>
															<ImagePlaceholder width='100%' height='100%' />
														</div>
													) : (
														<PreviewImage src={nft?.imageUrl ?? []} />
													)}
												</PreviewImageContainer>
											))}
										</Grid>
									</div>
								</div>

								<div className='flex md:justify-between flex-col sm:flex-col md:flex-row mt-6 sm:mt-6 md:mt-12'>
									<div className='flex flex-1 sm:flex-1 md:flex-[unset] sm:flex md:block'>
										<Button
											variant='dark'
											fullWidth
											onClick={() => {
												router.push(
													`${ROUTES.LOAN_LISTING_DETAILS}?loanId=${loan?.loanId}&borrower=${loan?.borrower}`
												)
												modal.remove()
											}}
										>
											{t('loan-listings:submit-loan-offer-modal.back-to-listing')}
										</Button>
									</div>

									<div className='flex justify-between gap-3 mt-3 sm:mt-3 md:mt-0'>
										<div className='flex flex-1 sm:flex-1 md:flex-[unset] sm:flex md:block'>
											<Button variant='secondary' fullWidth onClick={modal.remove}>
												{t('loan-listings:submit-loan-offer-modal.edit-offer')}
											</Button>
										</div>
										<div className='flex flex-1 sm:flex-1 md:flex-[unset] sm:flex md:block'>
											<Button
												variant='gradient'
												fullWidth
												onClick={() => {
													modal.resolve(true)
													modal.remove()
												}}
											>
												{t('loan-listings:submit-loan-offer-modal.submit-offer')}
											</Button>
										</div>
									</div>
								</div>
							</ModalBody>
						</ModalContent>
					</ModalLayoutContainer>
				</ModalContainer>
			</Modal>
		)
	}
)
export default SubmitLoanOfferModal
