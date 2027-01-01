import Image from 'next/image'
import listingSuccessImage from 'assets/images/listing-success.webp'
import { LunaIcon, TwitterIcon } from 'assets/icons/mixed'
import If from 'components/core/if-statement'
import { Button } from 'components/ui/button'
import { Chip } from 'components/ui/chip'
import { CopyField } from 'components/shared'
import { NFTCard } from 'components/shared/nft-card'
import { Dispatch, ReactNode, SetStateAction } from 'react'
import { useFormContext } from 'react-hook-form'

import { XShareButton } from 'react-share'
import { NavigationFooter } from 'components/shared/navigation-footer'
import { RaffleFormStepsProps } from 'types/raffle'
import { CREATE_RAFFLE_LISTING_FORM_STEPS } from 'constants/steps'
import { TicketOutlineIcon } from 'assets/icons/20ptOutline'
import { noop } from 'utils/js/noop'
import { combineDateAndTime } from 'utils/js/date'
import {
	ContentCard,
	ContentCardSubtitle,
	ContentCardTitle,
	ContentCardWrapper,
	EditButton,
	ConfirmNFTCardsContainer,
	NoContent,
	StepTitle,
	SuccessLabel,
	SuccessMessage,
	SuccessTitle,
} from 'components/create-listing'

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
	return (
		<div className='flex justify-between items-baseline'>
			{children}
			<EditButton onClick={onEditClick}>Edit</EditButton>
		</div>
	)
}

const SuccessScreen = ({ setStep }: SuccessScreenProps) => {
	const { reset, watch, getValues } = useFormContext<RaffleFormStepsProps>()
	const raffleDetailsUrl = getValues('raffleDetailsUrl')

	return (
		<div className='flex flex-col gap-4'>
			<ContentCard className='px-3 pt-4 pb-8 sm:pt-6 sm:pb-10'>
				<div className='m-auto flex items-center flex-col max-w-[314px]'>
					<Image
						src={listingSuccessImage}
						width={192}
						height={210}
						alt=''
						className='h-[210px] w-[192px] object-contain'
					/>
					<SuccessTitle>Congratulations!</SuccessTitle>
					<SuccessMessage>Your Raffle has been successfully created!</SuccessMessage>
					<div className='flex justify-center gap-3'>
						<Button
							variant='primary'
							onClick={() => {
								reset()
								setStep(CREATE_RAFFLE_LISTING_FORM_STEPS.SELECT_NFTS)
							}}
						>
							Create Another
						</Button>
						<XShareButton
							text='Checkout my raffle on Illiquid Labs'
							url={raffleDetailsUrl}
						>
							<Button onClick={e => e.preventDefault()} variant='dark'>
								<div className='pr-2'>
									<TwitterIcon fill='#F9FAFB' />
								</div>
								Tweet
							</Button>
						</XShareButton>
					</div>
				</div>
			</ContentCard>
			<ContentCard className='px-4 pt-4 pb-7 sm:px-6 sm:pt-6 sm:pb-9 flex flex-col gap-9'>
				<div>
					<SuccessLabel>Your Raffle URL</SuccessLabel>
					<CopyField data={`${watch('raffleDetailsUrl')}`} />
				</div>
				<div>
					<SuccessLabel>Transaction ID</SuccessLabel>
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
						<ContentCardTitle>Confirm Raffle</ContentCardTitle>
						<ContentCardSubtitle>
							Review the details below and make any adjustments
						</ContentCardSubtitle>

						{/* WHAT YOU ARE RAFFLING */}
						<div>
							<StepHeader
								onEditClick={() =>
									setStep(CREATE_RAFFLE_LISTING_FORM_STEPS.SELECT_NFTS)
								}
							>
								<StepTitle>
									What you’re raffling
									<span>
										{Number(selectedNFTs.length) === 1
											? `${selectedNFTs.length} NFT`
											: `${selectedNFTs.length} NFTs`}
									</span>
								</StepTitle>
							</StepHeader>

							<ConfirmNFTCardsContainer>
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
							</ConfirmNFTCardsContainer>
						</div>

						{/* RAFFLE END AND START TIME */}
						<div>
							<StepHeader
								onEditClick={() =>
									setStep(CREATE_RAFFLE_LISTING_FORM_STEPS.RAFFLE_DETAILS)
								}
							>
								<StepTitle>Raffle end date and end time</StepTitle>
							</StepHeader>
							<div className='pb-6 w-fit'>
								<Chip isViewMode>
									{combineDateAndTime(endDate, endTime).toLocaleString()}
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
								<StepTitle>Ticket supply</StepTitle>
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
								<StepTitle>Ticket price</StepTitle>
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
								<StepTitle>Comments</StepTitle>
							</StepHeader>
							<div className='pb-6 w-fit'>
								{comment ? (
									<Chip isViewMode>{`"${comment}"`}</Chip>
								) : (
									<NoContent>No comments specified</NoContent>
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
