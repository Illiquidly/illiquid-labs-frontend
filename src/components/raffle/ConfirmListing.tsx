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
import { NavigationFooter } from 'components/shared/navigation-footer'
import { RaffleFormStepsProps } from 'types/raffle'
import { CREATE_RAFFLE_LISTING_FORM_STEPS } from 'constants/steps'
import moment from 'moment'
import { TicketOutlineIcon } from 'assets/icons/20ptOutline'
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
	const { t } = useTranslation(['common', 'raffle'])
	const { reset, watch, getValues } = useFormContext<RaffleFormStepsProps>()
	const raffleDetailsUrl = getValues('raffleDetailsUrl')

	return (
		<div className='flex flex-col gap-4'>
			<ContentCard className='px-3 pt-4 pb-8 sm:pt-6 sm:pb-10'>
				<div className='m-auto flex items-center flex-col max-w-[314px]'>
					<ConfirmListingSuccessImage />
					<SuccessTitle>{t('raffle:confirm-listing.congratulations')}</SuccessTitle>
					<SuccessMessage>
						{t('raffle:confirm-listing.congratulations-message')}
					</SuccessMessage>
					<div className='flex justify-center gap-3'>
						<Button
							variant='primary'
							onClick={() => {
								reset()
								setStep(CREATE_RAFFLE_LISTING_FORM_STEPS.SELECT_NFTS)
							}}
						>
							{t('common:create-another')}
						</Button>
						<TwitterShareButton
							title={t('common:checkout-my-raffle')}
							url={raffleDetailsUrl}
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
					<SuccessLabel>{t('raffle:confirm-listing.your-listing-url')}</SuccessLabel>
					<CopyField data={`${watch('raffleDetailsUrl')}`} />
				</div>
				<div>
					<SuccessLabel>{t('raffle:confirm-listing.transaction-id')}</SuccessLabel>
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
	const { t } = useTranslation(['common', 'raffle'])
	const { getValues, setValue, watch, handleSubmit } =
		useFormContext<RaffleFormStepsProps>()

	const selectedCoverNFT = watch('coverNFT')
	const selectedNFTs = getValues('selectedNFTs')
	const comment = getValues('comment') || ''
	const isSuccessScreen = watch('isSuccessScreen')
	const ticketSupply = getValues('ticketSupply')
	const ticketPrice = getValues('ticketPrice')
	const ticketPriceCurrency = getValues('ticketPriceCurrency')
	const endTime = getValues('endTime')
	const endDate = getValues('endDate')

	return (
		<ContentCardWrapper>
			<If condition={isSuccessScreen}>
				<If.Then>
					<SuccessScreen setStep={setStep} />
				</If.Then>
				<If.Else>
					<ContentCard>
						<ContentCardTitle>
							{t('raffle:confirm-listing.title-message')}
						</ContentCardTitle>
						<ContentCardSubtitle>
							{t('raffle:confirm-listing.instruction')}
						</ContentCardSubtitle>

						{/* WHAT YOU ARE RAFFLING */}
						<div>
							<StepHeader
								onEditClick={() =>
									setStep(CREATE_RAFFLE_LISTING_FORM_STEPS.SELECT_NFTS)
								}
							>
								<StepTitle>
									{t('raffle:confirm-listing.what-are-you-raffling')}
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

						{/* RAFFLE END AND START TIME */}
						<div>
							<StepHeader
								onEditClick={() =>
									setStep(CREATE_RAFFLE_LISTING_FORM_STEPS.RAFFLE_DETAILS)
								}
							>
								<StepTitle>
									{t('raffle:confirm-listing.raffle-end-time-and-start-time')}
								</StepTitle>
							</StepHeader>
							<div className='pb-6 w-fit'>
								<Chip isViewMode>
									{moment(
										`${moment(endDate).format('YYYY-MM-DD')} ${moment(endTime).format(
											'HH:mm'
										)}`
									).toLocaleString()}
								</Chip>
							</div>
						</div>
						{/* Ticket Supply */}
						<div>
							<StepHeader
								onEditClick={() =>
									setStep(CREATE_RAFFLE_LISTING_FORM_STEPS.RAFFLE_DETAILS)
								}
							>
								<StepTitle>
									{t('raffle:confirm-listing.raffle-ticket-supply-label')}
								</StepTitle>
							</StepHeader>
							<div className='pb-6 w-fit'>
								<Chip isViewMode>
									<TicketOutlineIcon />
									{ticketSupply}
								</Chip>
							</div>
						</div>
						{/* Ticket Supply */}
						<div>
							<StepHeader
								onEditClick={() =>
									setStep(CREATE_RAFFLE_LISTING_FORM_STEPS.RAFFLE_DETAILS)
								}
							>
								<StepTitle>
									{t('raffle:confirm-listing.raffle-ticket-price-label')}
								</StepTitle>
							</StepHeader>
							<div className='pb-6 w-fit'>
								<Chip isViewMode>
									<LunaIcon />
									<div>{`${ticketPrice} ${ticketPriceCurrency}`}</div>
								</Chip>
							</div>
						</div>

						{/* Comment */}
						<div>
							<StepHeader
								onEditClick={() =>
									setStep(CREATE_RAFFLE_LISTING_FORM_STEPS.RAFFLE_DETAILS)
								}
							>
								<StepTitle>{t('raffle:confirm-listing.comments')}</StepTitle>
							</StepHeader>
							<div className='pb-6 w-fit'>
								{comment ? (
									<Chip isViewMode>{`"${comment}"`}</Chip>
								) : (
									<NoContent>
										{t('raffle:confirm-listing.no-content-comments')}
									</NoContent>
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
