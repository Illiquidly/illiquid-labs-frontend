import Image from 'next/image'
import listingSuccessImage from 'assets/images/listing-success.webp'
import { PrivateIcon, PublicIcon, TwitterIcon } from 'assets/icons/mixed'
import If from 'components/core/if-statement'
import { Button } from 'components/ui/button'
import { Chip, VisibilityChip } from 'components/ui/chip'
import { CopyField } from 'components/shared'
import { NFTCard } from 'components/shared/nft-card'
import { Dispatch, ReactNode, SetStateAction } from 'react'
import { useFormContext } from 'react-hook-form'

import { XShareButton } from 'react-share'
import { CREATE_TRADE_LISTING_FORM_STEPS } from 'constants/steps'
import { TradeFormStepsProps } from 'types'
import { NavigationFooter } from 'components/shared/navigation-footer'
import { VISIBILITY_TYPE } from 'constants/trade'
import { noop } from 'utils/js/noop'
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
	const { reset, watch, getValues } = useFormContext<TradeFormStepsProps>()
	const tradeDetailsUrl = getValues('tradeDetailsUrl')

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
					<SuccessMessage>
						{
							'Your listing has been successfully created! Check the activity feed on "My Dashboard" for incoming offers'
						}
					</SuccessMessage>
					<div className='flex justify-center gap-3'>
						<Button
							variant='primary'
							onClick={() => {
								reset()
								setStep(CREATE_TRADE_LISTING_FORM_STEPS.SELECT_NFTS)
							}}
						>
							Create Another
						</Button>
						<XShareButton
							text='Checkout my trade on Illiquid Labs'
							url={tradeDetailsUrl}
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
					<SuccessLabel>Your Listing URL</SuccessLabel>
					<CopyField data={`${watch('tradeDetailsUrl')}`} />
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
		useFormContext<TradeFormStepsProps>()

	const selectedCoverNFT = watch('coverNFT')
	const selectedNFTs = getValues('selectedNFTs')
	const selectedCollections = getValues('collections') || []
	const selectedComment = getValues('comment') || ''
	const selectedVisibilityType = getValues('visibilityType')
	const selectedWalletAddress = getValues('walletAddress')
	const isSuccessScreen = watch('isSuccessScreen')

	return (
		<ContentCardWrapper>
			<If condition={isSuccessScreen}>
				<If.Then>
					<SuccessScreen setStep={setStep} />
				</If.Then>
				<If.Else>
					<ContentCard>
						<ContentCardTitle>
							Let’s double check everything looks good
						</ContentCardTitle>
						<ContentCardSubtitle>
							Review the details below and make any adjustments
						</ContentCardSubtitle>

						{/* WHAT YOU ARE OFFERING */}
						<div>
							<StepHeader
								onEditClick={() => setStep(CREATE_TRADE_LISTING_FORM_STEPS.SELECT_NFTS)}
							>
								<StepTitle>
									What you’re offering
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

						{/* WHAT YOU ARE LOOKING FOR */}
						<div>
							<StepHeader
								onEditClick={() =>
									setStep(CREATE_TRADE_LISTING_FORM_STEPS.TRADE_DETAILS)
								}
							>
								<StepTitle>What you’re looking for</StepTitle>
							</StepHeader>
							<div className='flex pb-6 flex-wrap gap-x-1 gap-y-2'>
								<If condition={selectedCollections.length > 0}>
									<If.Then>
										{selectedCollections.map(selectedCollection => (
											<Chip isViewMode flexGrowItems key={selectedCollection.value}>
												{selectedCollection.label}
											</Chip>
										))}
									</If.Then>

									<If.Else>
										<NoContent>Any offer</NoContent>
									</If.Else>
								</If>
							</div>
						</div>

						{/* COMMENTS */}
						<div>
							<StepHeader
								onEditClick={() =>
									setStep(CREATE_TRADE_LISTING_FORM_STEPS.TRADE_DETAILS)
								}
							>
								<StepTitle>Comments</StepTitle>
							</StepHeader>
							<div className='pb-6 w-fit'>
								{selectedComment ? (
									<Chip isViewMode>{`"${selectedComment}"`}</Chip>
								) : (
									<NoContent>No comments specified</NoContent>
								)}
							</div>
						</div>

						{/* TRADE VISIBILITY */}
						<div>
							<StepHeader
								onEditClick={() =>
									setStep(CREATE_TRADE_LISTING_FORM_STEPS.CHOOSE_VISIBILITY)
								}
							>
								<StepTitle>Trade visibility</StepTitle>
							</StepHeader>
							<div className='pb-6'>
								{selectedVisibilityType === VISIBILITY_TYPE.PUBLIC ? (
									<VisibilityChip
										icon={<PublicIcon />}
										leftText='Public'
										rightText='Everyone will see this listing'
									/>
								) : (
									<VisibilityChip
										icon={<PrivateIcon />}
										leftText='Private'
										rightText={selectedWalletAddress}
									/>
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
