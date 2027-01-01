import Image from 'next/image'
import privateTradeImage from 'assets/images/private-trade.webp'
import publicTradeImage from 'assets/images/public-trade.webp'
import { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

import { WalletIcon } from 'assets/icons/mixed'
import {
	RadioCard as RadioCardSelector,
	RadioInputGroupProvider,
} from 'components/ui'
import { TextInputField } from 'components/form/fields/text-input-field'
import RadioCard, { RadioCardText } from 'components/ui/radio/RadioCardInput'
import useIsMobile from 'hooks/react/useIsMobile'
import { TradeFormStepsProps } from 'types'
import { NavigationFooter } from 'components/shared/navigation-footer'
import { VISIBILITY_TYPE } from 'constants/trade'
import {
	CompactContentCard,
	ContentCardSubtitle,
	ContentCardTitle,
	ContentCardWrapper,
	FormWrapper,
	StackedRadioWrapper,
} from 'components/create-listing'

const ChooseVisibilityCollectionSelector = () => {
	const { register } = useFormContext<TradeFormStepsProps>()

	return (
		<div className='flex gap-2'>
			<RadioCardSelector
				value={VISIBILITY_TYPE.PUBLIC}
				title='Public'
				subtitle='Listing visible to all users'
				Image={
					<Image
						src={publicTradeImage}
						width={122}
						height={122}
						alt=''
						className='size-[122px] object-contain'
					/>
				}
				{...register('visibilityType')}
			/>
			<RadioCardSelector
				value={VISIBILITY_TYPE.PRIVATE}
				title='Private'
				subtitle='Trade privately, whitelist a wallet'
				Image={
					<Image
						src={privateTradeImage}
						width={122}
						height={122}
						alt=''
						className='size-[122px] object-contain'
					/>
				}
				{...register('visibilityType')}
			/>
		</div>
	)
}

const ChooseVisibilityForm = () => {
	const isMobile = useIsMobile()
	const {
		register,
		setValue,
		getValues,
		unregister,
		formState: { errors },
	} = useFormContext<TradeFormStepsProps>()

	const visibilityType = getValues('visibilityType')

	useEffect(() => {
		if (visibilityType === VISIBILITY_TYPE.PUBLIC) {
			unregister('walletAddress', { keepValue: true })
		}
	}, [visibilityType, unregister])

	return (
		<FormWrapper>
			<RadioInputGroupProvider
				value={visibilityType}
				name={register('visibilityType').name}
				onChange={e =>
					setValue('visibilityType', e.target.value as VISIBILITY_TYPE)
				}
			>
				<StackedRadioWrapper>
					<RadioCard value={VISIBILITY_TYPE.PUBLIC}>
						<RadioCardText>
							{'Public'}
							{isMobile && (
								<div className='block sm:hidden text-gray700 text-[13px] leading-5 font-heebo'>
									All users will be able to view the listing
								</div>
							)}
						</RadioCardText>
					</RadioCard>

					<RadioCard value={VISIBILITY_TYPE.PRIVATE}>
						<RadioCardText>
							{'Private'}
							{isMobile && (
								<div className='block sm:hidden text-gray700 text-[13px] leading-5 font-heebo'>
									{"Share with a specific peer's wallet address"}
								</div>
							)}
						</RadioCardText>
					</RadioCard>
				</StackedRadioWrapper>
			</RadioInputGroupProvider>
			<div className='pt-6'>
				{getValues('visibilityType') === VISIBILITY_TYPE.PUBLIC && (
					<div className='text-center font-heebo font-medium text-base leading-6 rounded-lg px-10 py-3 md:px-3 md:py-6 text-gray800 bg-dark100 sm:bg-dark400'>
						Whoohoo! This listing will be available for everyone :)
					</div>
				)}
				{getValues('visibilityType') === VISIBILITY_TYPE.PRIVATE && (
					<TextInputField
						label='Enter a peer wallet address'
						id='walletAddress'
						iconLeft={<WalletIcon />}
						{...register('walletAddress')}
						fieldError={errors.walletAddress && errors.walletAddress.message}
						error={!!errors.walletAddress}
						placeholder='Enter a wallet address'
					/>
				)}
			</div>
		</FormWrapper>
	)
}

interface Props {
	goNextStep: () => void
	goBackStep: () => void
}

export const ChooseVisibility = ({ goNextStep, goBackStep }: Props) => {
	const {
		getValues,
		watch,
		trigger,
		formState: { isValid },
	} = useFormContext<TradeFormStepsProps>()
	const watchVisibilityType = watch('visibilityType', undefined)
	const isMobile = useIsMobile()

	return (
		<ContentCardWrapper>
			<CompactContentCard>
				<ContentCardTitle>{"What's the listing's visibility?"}</ContentCardTitle>
				<ContentCardSubtitle>
					{
						"Define if you'd this to be available to the public or just for a specific user"
					}
				</ContentCardSubtitle>
				{!watchVisibilityType && !isMobile ? (
					<ChooseVisibilityCollectionSelector />
				) : (
					<ChooseVisibilityForm />
				)}
			</CompactContentCard>

			{/* Footer Navigation Section */}
			<NavigationFooter
				goBackStep={goBackStep}
				goNextStep={async () => {
					const isValidWalletAddress = await trigger(['walletAddress'])
					if (isValidWalletAddress) {
						goNextStep()
					}
				}}
				isNextButtonDisabled={!getValues('visibilityType') || !isValid}
			/>
		</ContentCardWrapper>
	)
}
