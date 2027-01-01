import { useRouter } from 'next/router'
import { useFieldArray, useFormContext } from 'react-hook-form'
import { TextAreaField, TextInputField } from 'components/form'

import { NavigationFooter } from 'components/shared/navigation-footer'
import { SendFormStepsProps } from 'types/send/types'

import { AIRDROP_TYPE, SEND_TYPE } from 'constants/sendTypes'
import ImagePlaceholder from 'assets/images/ImagePlaceholder'
import {
	ContentCard,
	ContentCardSubtitle,
	ContentCardTitle,
	ContentCardWrapper,
	FormWrapper,
} from './SendDetails.styled'
import { NFTDetailsLabel, PreviewImage, PreviewImageContainer } from './styled'

interface Props {
	goNextStep: () => void
	goBackStep: () => void
}

export const SendDetails = ({ goNextStep, goBackStep }: Props) => {
	const router = useRouter()

	const { type: sendType = SEND_TYPE.MULTI_SEND_TYPE } = router.query

	const {
		control,
		register,
		watch,
		formState: { isValid, errors },
	} = useFormContext<SendFormStepsProps>()

	const { fields } = useFieldArray({
		control,
		name: 'selectedNFTs',
	})

	const airdropType = watch('airdropType')

	return (
		<ContentCardWrapper>
			<ContentCard>
				<ContentCardTitle>
					{sendType === SEND_TYPE.AIRDROP_TYPE &&
					airdropType === AIRDROP_TYPE.PARTICIPANTS
						? 'Enter the receiving address of the wallets who should receive each NFT. '
						: 'These items will be included in the send.'}
				</ContentCardTitle>
				<ContentCardSubtitle>
					{sendType === SEND_TYPE.AIRDROP_TYPE &&
					airdropType === AIRDROP_TYPE.PARTICIPANTS
						? 'Fill out the address information below.'
						: 'Define the details of your send'}
				</ContentCardSubtitle>
				<FormWrapper>
					{sendType === SEND_TYPE.MULTI_SEND_TYPE && (
						<div className='pt-2'>
							<TextInputField
								label={"Recipient"}
								id='recipient'
								{...register('recipient')}
								fieldError={
									errors.recipient && errors?.recipient?.message
								}
								error={!!errors.recipient}
								placeholder={"Enter recipient address"}
							/>
						</div>
					)}

					{sendType === SEND_TYPE.AIRDROP_TYPE &&
						airdropType === AIRDROP_TYPE.PARTICIPANTS && (
							<div className='flex flex-col gap-4 mt-3 mb-[25px]'>
								<div className='flex gap-6 items-center'>
									<div className='w-[90px]'>
										<NFTDetailsLabel>{"NFT"}</NFTDetailsLabel>
									</div>
									<NFTDetailsLabel>
										{"Receiving Wallet"}
									</NFTDetailsLabel>
								</div>
								{fields.map((nft, index) => (
									<div key={nft.id} className='flex gap-6 items-center'>
										<PreviewImageContainer>
											{nft.imageUrl?.every(img => img === '') ? (
												<ImagePlaceholder width='80px' height='80px' />
											) : (
												<PreviewImage src={nft.imageUrl ?? []} />
											)}
										</PreviewImageContainer>
										<div className='flex flex-1 pt-[26px]'>
											<TextInputField
												{...register(`selectedNFTs.${index}.recipient`)}
												placeholder={"Enter recipient address"}
											/>
										</div>
									</div>
								))}
							</div>
						)}

					<div className='pt-2'>
						<TextAreaField
							style={{ height: '128px' }}
							label={"Write a comment"}
							id='memo'
							{...register('memo')}
							fieldError={errors.memo && errors?.memo?.message}
							error={!!errors.memo}
							placeholder={""}
						/>
					</div>
				</FormWrapper>
			</ContentCard>

			{/* Footer Navigation Section */}
			<NavigationFooter
				goBackStep={goBackStep}
				goNextStep={goNextStep}
				isNextButtonDisabled={!isValid}
			/>
		</ContentCardWrapper>
	)
}
