import { LunaIcon, TwitterIcon } from 'assets/icons/mixed'
import ConfirmListingSuccessImage from 'assets/images/ConfirmListingSuccessImage'
import If from 'components/core/if-statement'
import { Button } from 'components/ui/button'
import { Chip } from 'components/ui/chip'
import { CopyField } from 'components/shared'
import { NFTCard } from 'components/shared/nft-card'
import { useTranslation } from 'next-i18next/pages'
import { Dispatch, ReactNode, SetStateAction } from 'react'
import { useFormContext } from 'react-hook-form'
import { noop } from 'lodash'

import { TwitterShareButton } from 'react-share'
import {
	CREATE_LOAN_LISTING_FORM_STEPS,
	CREATE_TRADE_LISTING_FORM_STEPS,
} from 'constants/steps'
import { LoanFormStepsProps } from 'types'
import { NavigationFooter } from 'components/shared/navigation-footer'
import {} from 'constants/trade'
import {
	ContentCard,
	ContentCardSubtitle,
	ContentCardTitle,
	ContentCardWrapper,
	EditButton,
	NFTCardsContainer,
	NoContent,
	StepTitle,
	SuccessLabel,
	SuccessMessage,
	SuccessTitle,
} from './ConfirmListing.styled'

interface StepHeaderProps {
	children: ReactNode
	onEditClick: () => void
}

interface SuccessScreenProps {
	setStep: Dispatch<SetStateAction<number>>
}
interface Props {
	goBackStep: () => void
	setStep: Dispatch<SetStateAction<number>>
	canGoToNextStep: boolean
}

const StepHeader = ({ children, onEditClick }: StepHeaderProps) => {
	const { t } = useTranslation(['common'])

	return (
		<div className='flex justify-between items-baseline'>
			{children}
			<EditButton onClick={onEditClick}>{t('common:edit')}</EditButton>
		</div>
	)
}

const SuccessScreen = ({ setStep }: SuccessScreenProps) => {
	const { t } = useTranslation(['common', 'loan'])
	const { reset, watch, getValues } = useFormContext<LoanFormStepsProps>()
	const loanDetailsUrl = getValues('loanDetailsUrl')

	return (
		<div className='flex flex-col gap-4'>
			<ContentCard className='px-3 pt-4 pb-8 sm:pt-6 sm:pb-10'>
				<div className='m-auto flex items-center flex-col max-w-[314px]'>
					<ConfirmListingSuccessImage />
					<SuccessTitle>{t('loan:confirm-listing.congratulations')}</SuccessTitle>
					<SuccessMessage>
						{t('loan:confirm-listing.congratulations-message')}
					</SuccessMessage>
					<div className='flex justify-center gap-3'>
						<Button
							variant='primary'
							onClick={() => {
								reset()
								setStep(CREATE_LOAN_LISTING_FORM_STEPS.SELECT_NFTS)
							}}
						>
							{t('common:create-another')}
						</Button>
						<TwitterShareButton
							title={t('common:checkout-my-loan')}
							url={loanDetailsUrl}
						>
							<Button onClick={e => e.preventDefault()} variant='dark'>
								<div className='pr-2'>
									<TwitterIcon fill='#F9FAFB' />
								</div>
								{t('common:tweet')}
							</Button>
						</TwitterShareButton>
					</div>
				</div>
			</ContentCard>
			<ContentCard className='px-4 pt-4 pb-7 sm:px-6 sm:pt-6 sm:pb-9 flex flex-col gap-9'>
				<div>
					<SuccessLabel>{t('loan:confirm-listing.your-listing-url')}</SuccessLabel>
					<CopyField data={`${watch('loanDetailsUrl')}`} />
				</div>
				<div>
					<SuccessLabel>{t('loan:confirm-listing.transaction-id')}</SuccessLabel>
					<CopyField data={`${watch('terraFinderUrl')}`} />
				</div>
			</ContentCard>
		</div>
	)
}

export const ConfirmListing = ({
	goBackStep,
	setStep,
	canGoToNextStep,
}: Props) => {
	const { t } = useTranslation(['common', 'loan'])
	const { getValues, setValue, watch, handleSubmit } =
		useFormContext<LoanFormStepsProps>()

	const selectedCoverNFT = watch('coverNFT')
	const selectedNFTs = getValues('selectedNFTs')
	const selectedComment = getValues('comment') || ''
	const interestRate = getValues('interestRate')
	const loanPeriod = getValues('loanPeriod')
	const tokenAmount = getValues('tokenAmount')
	const isSuccessScreen = watch('isSuccessScreen')
	const tokenName = getValues('tokenName')

	return (
		<ContentCardWrapper>
			<If condition={isSuccessScreen}>
				<If.Then>
					<SuccessScreen setStep={setStep} />
				</If.Then>
				<If.Else>
					<ContentCard>
						<ContentCardTitle>
							{t('loan:confirm-listing.title-message')}
						</ContentCardTitle>
						<ContentCardSubtitle>
							{t('loan:confirm-listing.instruction')}
						</ContentCardSubtitle>

						{/* WHAT YOU ARE OFFERING */}
						<div>
							<StepHeader
								onEditClick={() => setStep(CREATE_TRADE_LISTING_FORM_STEPS.SELECT_NFTS)}
							>
								<StepTitle>
									{t('loan:confirm-listing.what-are-you-offering')}
									<span>{t('common:nft', { count: selectedNFTs.length })}</span>
								</StepTitle>
							</StepHeader>

							<NFTCardsContainer>
								{selectedNFTs.map(selectedNFT => {
									return (
										<NFTCard
											key={`${selectedNFT.collectionAddress}_${selectedNFT.tokenId}`}
											{...selectedNFT}
											size='small'
											isCover={
												`${selectedNFT.collectionAddress}_${selectedNFT.tokenId}` ===
												`${selectedCoverNFT.collectionAddress}_${selectedCoverNFT.tokenId}`
											}
											hasCoverSelector
											onCardClick={() => setValue('coverNFT', selectedNFT)}
										/>
									)
								})}
							</NFTCardsContainer>
						</div>

						{/* COMMENTS */}
						<div>
							<StepHeader
								onEditClick={() =>
									setStep(CREATE_TRADE_LISTING_FORM_STEPS.TRADE_DETAILS)
								}
							>
								<StepTitle>{t('loan:confirm-listing.loan-details')}</StepTitle>
							</StepHeader>
							<div className='flex pb-6 gap-2 flex-wrap'>
								<Chip isViewMode>
									<div className='flex mr-0.5 items-center'>
										<LunaIcon />
									</div>
									{tokenAmount} {tokenName}
								</Chip>
								<Chip isViewMode>
									{interestRate}% {t('common:interest-rate')}
								</Chip>
								<Chip isViewMode>
									{t('loan:confirm-listing.day-loan', { day: loanPeriod })}
								</Chip>
							</div>
						</div>

						{/* COMMENTS */}
						<div>
							<StepHeader
								onEditClick={() =>
									setStep(CREATE_TRADE_LISTING_FORM_STEPS.TRADE_DETAILS)
								}
							>
								<StepTitle>{t('loan:confirm-listing.comments')}</StepTitle>
							</StepHeader>
							<div className='pb-6 w-fit'>
								{selectedComment ? (
									<Chip isViewMode>{`"${selectedComment}"`}</Chip>
								) : (
									<NoContent>{t('loan:confirm-listing.no-content-comments')}</NoContent>
								)}
							</div>
						</div>
					</ContentCard>

					{/* Footer Navigation Section */}
					<NavigationFooter
						canGoToNextStep={canGoToNextStep}
						goBackStep={goBackStep}
						goNextStep={() => handleSubmit(noop)}
						isNextButtonDisabled={false}
					/>
				</If.Else>
			</If>
		</ContentCardWrapper>
	)
}
