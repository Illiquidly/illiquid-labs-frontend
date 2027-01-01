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
import {
	CREATE_LOAN_LISTING_FORM_STEPS,
	CREATE_TRADE_LISTING_FORM_STEPS,
} from 'constants/steps'
import { LoanFormStepsProps } from 'types'
import { NavigationFooter } from 'components/shared/navigation-footer'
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
	const { reset, watch, getValues } = useFormContext<LoanFormStepsProps>()
	const loanDetailsUrl = getValues('loanDetailsUrl')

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
					<SuccessMessage>Your Loan has been successfully created!</SuccessMessage>
					<div className='flex justify-center gap-3'>
						<Button
							variant='primary'
							onClick={() => {
								reset()
								setStep(CREATE_LOAN_LISTING_FORM_STEPS.SELECT_NFTS)
							}}
						>
							Create Another
						</Button>
						<XShareButton
							text='Checkout my loan on Illiquid Labs'
							url={loanDetailsUrl}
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
					<SuccessLabel>Your Loan URL</SuccessLabel>
					<CopyField data={`${watch('loanDetailsUrl')}`} />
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
									Collateral you’re offering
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

						{/* COMMENTS */}
						<div>
							<StepHeader
								onEditClick={() =>
									setStep(CREATE_TRADE_LISTING_FORM_STEPS.TRADE_DETAILS)
								}
							>
								<StepTitle>Loan Details</StepTitle>
							</StepHeader>
							<div className='flex pb-6 gap-2 flex-wrap'>
								<Chip isViewMode>
									<div className='flex mr-0.5 items-center'>
										<LunaIcon />
									</div>
									{tokenAmount} {tokenName}
								</Chip>
								<Chip isViewMode>
									{interestRate}% {'interest'}
								</Chip>
								<Chip isViewMode>{`${loanPeriod} day loan`}</Chip>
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
