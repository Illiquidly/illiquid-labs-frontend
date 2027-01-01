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

import { NavigationFooter } from 'components/shared/navigation-footer'
import { SendFormStepsProps } from 'types/send'
import { CREATE_SEND_FORM_STEPS } from 'constants/steps'
import { useRouter } from 'next/router'
import { SEND_TYPE } from 'constants/sendTypes'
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
} from './ConfirmSend.styled'
import RecipientTable from './RecipientTable'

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
	const { t } = useTranslation(['common', 'send'])
	const { reset, watch } = useFormContext<SendFormStepsProps>()

	return (
		<div className='flex flex-col gap-4'>
			<ContentCard className='px-3 pt-4 pb-8 sm:pt-6 sm:pb-10'>
				<div className='m-auto flex items-center flex-col max-w-[314px]'>
					<ConfirmListingSuccessImage />
					<SuccessTitle>{t('send:confirm-send.congratulations')}</SuccessTitle>
					<SuccessMessage>
						{t('send:confirm-send.congratulations-message')}
					</SuccessMessage>
					<div className='flex justify-center gap-3'>
						<Button
							variant='primary'
							onClick={() => {
								reset()
								setStep(CREATE_SEND_FORM_STEPS.SELECT_NFTS)
							}}
						>
							{t('common:send-another')}
						</Button>
					</div>
				</div>
			</ContentCard>
			<ContentCard className='px-4 pt-4 pb-7 sm:px-6 sm:pt-6 sm:pb-9 flex flex-col gap-9'>
				<div>
					<SuccessLabel>{t('send:confirm-send.transaction-id')}</SuccessLabel>
					<CopyField data={`${watch('terraFinderUrl')}`} />
				</div>
			</ContentCard>
		</div>
	)
}

export const ConfirmSend = ({
	goBackStep,
	setStep,
	canGoToNextStep,
}: Props) => {
	const { t } = useTranslation(['common', 'send'])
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
					<ContentCard>
						<ContentCardTitle>
							{t('send:confirm-send.title-message')}
						</ContentCardTitle>
						<ContentCardSubtitle>
							{t('send:confirm-send.instruction')}
						</ContentCardSubtitle>

						{/* WHAT YOU ARE SENDING */}
						<div>
							<StepHeader
								onEditClick={() => setStep(CREATE_SEND_FORM_STEPS.SELECT_NFTS)}
							>
								<StepTitle>
									{t('send:confirm-send.what-are-you-sending')}
									<span>{t('common:nft', { count: selectedNFTs.length })}</span>
								</StepTitle>
							</StepHeader>

							{sendType === SEND_TYPE.MULTI_SEND_TYPE && (
								<NFTCardsContainer>
									{selectedNFTs.map(selectedNFT => {
										return (
											<NFTCard
												key={`${selectedNFT.collectionAddress}_${selectedNFT.tokenId}`}
												{...selectedNFT}
												size='small'
											/>
										)
									})}
								</NFTCardsContainer>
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
								<StepTitle>{t('send:confirm-send.memo')}</StepTitle>
							</StepHeader>
							<div className='pb-6 w-fit'>
								{memo ? (
									<Chip isViewMode>{`"${memo}"`}</Chip>
								) : (
									<NoContent>{t('send:confirm-send.no-content-memo')}</NoContent>
								)}
							</div>
						</div>

						{/* Recipient */}
						{sendType === SEND_TYPE.MULTI_SEND_TYPE && (
							<div>
								<StepHeader
									onEditClick={() => setStep(CREATE_SEND_FORM_STEPS.RECIPIENT_DETAILS)}
								>
									<StepTitle>{t('send:confirm-send.recipient')}</StepTitle>
								</StepHeader>
								<div className='pb-6 w-fit'>
									{recipient ? (
										<Chip isViewMode>{`"${recipient}"`}</Chip>
									) : (
										<NoContent>{t('send:confirm-send.no-content-recipient')}</NoContent>
									)}
								</div>
							</div>
						)}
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
