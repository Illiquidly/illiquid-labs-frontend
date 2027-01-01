import Image from 'next/image'
import listingSuccessImage from 'assets/images/listing-success.webp'
import If from 'components/core/if-statement'
import { Button } from 'components/ui/button'
import { Chip } from 'components/ui/chip'
import { CopyField } from 'components/shared'
import { NFTCard } from 'components/shared/nft-card'
import { Dispatch, ReactNode, SetStateAction } from 'react'
import { useFormContext } from 'react-hook-form'

import { NavigationFooter } from 'components/shared/navigation-footer'
import { SendFormStepsProps } from 'types/send'
import { CREATE_SEND_FORM_STEPS } from 'constants/steps'
import { useRouter } from 'next/router'
import { SEND_TYPE } from 'constants/sendTypes'
import RecipientTable from './RecipientTable'
import { noop } from 'utils/js/noop'
import {
	CompactContentCard,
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
	const { reset, watch } = useFormContext<SendFormStepsProps>()

	return (
		<div className='flex flex-col gap-4'>
			<CompactContentCard className='px-3 pt-4 pb-8 sm:pt-6 sm:pb-10'>
				<div className='m-auto flex items-center flex-col max-w-[314px]'>
					<Image
						src={listingSuccessImage}
						width={192}
						height={210}
						alt=''
						className='h-[210px] w-[192px] object-contain'
					/>
					<SuccessTitle>Congratulations!</SuccessTitle>
					<SuccessMessage>Your Send has been successfully executed!</SuccessMessage>
					<div className='flex justify-center gap-3'>
						<Button
							variant='primary'
							onClick={() => {
								reset()
								setStep(CREATE_SEND_FORM_STEPS.SELECT_NFTS)
							}}
						>
							Send Another
						</Button>
					</div>
				</div>
			</CompactContentCard>
			<CompactContentCard className='px-4 pt-4 pb-7 sm:px-6 sm:pt-6 sm:pb-9 flex flex-col gap-9'>
				<div>
					<SuccessLabel>Transaction ID</SuccessLabel>
					<CopyField data={`${watch('terraFinderUrl')}`} />
				</div>
			</CompactContentCard>
		</div>
	)
}

export const ConfirmSend = ({
	goBackStep,
	setStep,
	canGoToNextStep,
}: Props) => {
	const { getValues, watch, handleSubmit } = useFormContext<SendFormStepsProps>()

	const selectedNFTs = getValues('selectedNFTs')
	const memo = getValues('memo') || ''
	const recipient = getValues('recipient') || ''
	const isSuccessScreen = watch('isSuccessScreen')
	const router = useRouter()

	const { type: sendType = SEND_TYPE.MULTI_SEND_TYPE } = router.query

	return (
		<ContentCardWrapper>
			<If condition={isSuccessScreen}>
				<If.Then>
					<SuccessScreen setStep={setStep} />
				</If.Then>
				<If.Else>
					<CompactContentCard>
						<ContentCardTitle>Confirm Send</ContentCardTitle>
						<ContentCardSubtitle>
							Review the details below and make any adjustments
						</ContentCardSubtitle>

						{/* WHAT YOU ARE SENDING */}
						<div>
							<StepHeader
								onEditClick={() => setStep(CREATE_SEND_FORM_STEPS.SELECT_NFTS)}
							>
								<StepTitle>
									What you’re sending
									<span>
										{Number(selectedNFTs.length) === 1
											? `${selectedNFTs.length} NFT`
											: `${selectedNFTs.length} NFTs`}
									</span>
								</StepTitle>
							</StepHeader>

							{sendType === SEND_TYPE.MULTI_SEND_TYPE && (
								<ConfirmNFTCardsContainer>
									{selectedNFTs.map(selectedNFT => {
										return (
											<NFTCard
												key={`${selectedNFT.collectionAddress}_${selectedNFT.tokenId}`}
												{...selectedNFT}
												size='small'
											/>
										)
									})}
								</ConfirmNFTCardsContainer>
							)}

							{sendType === SEND_TYPE.AIRDROP_TYPE && (
								<RecipientTable nfts={selectedNFTs} />
							)}
						</div>

						{/* Memo */}
						<div>
							<StepHeader
								onEditClick={() => setStep(CREATE_SEND_FORM_STEPS.RECIPIENT_DETAILS)}
							>
								<StepTitle>Comments</StepTitle>
							</StepHeader>
							<div className='pb-6 w-fit'>
								{memo ? (
									<Chip isViewMode>{`"${memo}"`}</Chip>
								) : (
									<NoContent>No comments specified</NoContent>
								)}
							</div>
						</div>

						{/* Recipient */}
						{sendType === SEND_TYPE.MULTI_SEND_TYPE && (
							<div>
								<StepHeader
									onEditClick={() => setStep(CREATE_SEND_FORM_STEPS.RECIPIENT_DETAILS)}
								>
									<StepTitle>Recipient</StepTitle>
								</StepHeader>
								<div className='pb-6 w-fit'>
									{recipient ? (
										<Chip isViewMode>{`"${recipient}"`}</Chip>
									) : (
										<NoContent>No recipient specified</NoContent>
									)}
								</div>
							</div>
						)}
					</CompactContentCard>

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
