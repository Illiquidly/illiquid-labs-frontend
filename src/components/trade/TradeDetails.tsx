import Image from 'next/image'
import openToOffersImage from 'assets/images/open-to-offers.webp'
import specifiedCollectionImage from 'assets/images/specified-collection.webp'
import { Controller, useFieldArray, useFormContext } from 'react-hook-form'

import {
	MultiSelectInput,
	RadioCard as RadioCardSelector,
	RadioInputGroupProvider,
} from 'components/ui'
import If from 'components/core/if-statement'
import { Chip } from 'components/ui/chip'
import { TextInputField } from 'components/form/fields/text-input-field'
import RadioCard, { RadioCardText } from 'components/ui/radio/RadioCardInput'
import useIsMobile from 'hooks/react/useIsMobile'
import useVerifiedCollections from 'hooks/query/useVerifiedCollections'
import { TradeFormStepsProps } from 'types'
import { NavigationFooter } from 'components/shared/navigation-footer'
import { FieldLabel } from 'components/form/components'
import { LOOKING_FOR_TYPE } from 'constants/trade'
import { TextAreaField, TokenInputField } from 'components/form'
import {
	ChipsWrapper,
	ContentCard,
	ContentCardSubtitle,
	ContentCardTitle,
	ContentCardWrapper,
	FormWrapper,
	StackedRadioWrapper,
} from 'components/create-listing'

const TradeDetailsCollectionSelector = () => {
	const { register, setValue, getValues } = useFormContext<TradeFormStepsProps>()
	const isMobile = useIsMobile()

	return (
		<div className='flex gap-2'>
			<If condition={isMobile}>
				<If.Then>
					<RadioInputGroupProvider
						value={getValues('lookingForType')}
						name={register('lookingForType').name}
						onChange={e =>
							setValue('lookingForType', e.target.value as LOOKING_FOR_TYPE)
						}
					>
						<StackedRadioWrapper>
							<RadioCard value={LOOKING_FOR_TYPE.SPECIFIC}>
								<RadioCardText>{'Specify collections & tokens'}</RadioCardText>
							</RadioCard>

							<RadioCard value={LOOKING_FOR_TYPE.ANY}>
								<RadioCardText>Open to any offers</RadioCardText>
							</RadioCard>
						</StackedRadioWrapper>
					</RadioInputGroupProvider>
				</If.Then>

				<If.Else>
					<RadioCardSelector
						value={LOOKING_FOR_TYPE.SPECIFIC}
						title={'Specify collections & tokens'}
						Image={
							<Image
								src={specifiedCollectionImage}
								width={122}
								height={122}
								alt=''
								className='size-[122px] object-contain'
							/>
						}
						{...register('lookingForType')}
					/>
					<RadioCardSelector
						value={LOOKING_FOR_TYPE.ANY}
						title='Open to any offers'
						Image={
							<Image
								src={openToOffersImage}
								width={122}
								height={122}
								alt=''
								className='size-[122px] object-contain'
							/>
						}
						{...register('lookingForType')}
					/>
				</If.Else>
			</If>
		</div>
	)
}

const TradeDetailsForm = () => {
	const {
		register,
		setValue,
		getValues,
		control,
		watch,
		formState: { errors },
	} = useFormContext<TradeFormStepsProps>()

	const { remove } = useFieldArray({
		control,
		name: 'collections',
	})

	const { data: verifiedCollections } = useVerifiedCollections()

	return (
		<FormWrapper>
			<RadioInputGroupProvider
				value={getValues('lookingForType')}
				name={register('lookingForType').name}
				onChange={e =>
					setValue('lookingForType', e.target.value as LOOKING_FOR_TYPE)
				}
			>
				<StackedRadioWrapper>
					<RadioCard value={LOOKING_FOR_TYPE.SPECIFIC}>
						<RadioCardText>{'Specify collections & tokens'}</RadioCardText>
					</RadioCard>

					<RadioCard value={LOOKING_FOR_TYPE.ANY}>
						<RadioCardText>Open to any offers</RadioCardText>
					</RadioCard>
				</StackedRadioWrapper>
			</RadioInputGroupProvider>

			{getValues('lookingForType') === LOOKING_FOR_TYPE.ANY && (
				<div style={{ paddingTop: '48px' }}>
					<TextAreaField
						label='Write a comment'
						id='comment'
						style={{ height: '128px' }}
						{...register('comment')}
						placeholder='Enter text'
					/>
				</div>
			)}

			{getValues('lookingForType') === LOOKING_FOR_TYPE.SPECIFIC && (
				<>
					<div style={{ paddingTop: '24px' }}>
						<FieldLabel htmlFor='collections'>
							{"Collections I'm interested in"}
						</FieldLabel>
						<Controller
							name='collections'
							control={control}
							render={({ field: { value, onChange, onBlur } }) => (
								<MultiSelectInput
									error={!!errors.collections}
									placeholder='Search collections...'
									dropdownTitle='NFT name'
									value={value}
									onBlur={onBlur}
									onChange={onChange}
									dismissOnOutsideClick
									options={(verifiedCollections ?? []).map(collection => {
										return {
											label: collection.collectionName,
											value: collection.collectionAddress,
										}
									})}
								/>
							)}
						/>
					</div>

					<ChipsWrapper>
						{watch('collections').map((collection, index) => (
							<Chip key={collection.value} onClick={() => remove(index)}>
								{collection.label}
							</Chip>
						))}
					</ChipsWrapper>

					<div style={{ paddingTop: '8px' }}>
						<TokenInputField
							label="Tokens I'm interested in"
							id='tokenAmount'
							{...register('tokenAmount')}
							fieldError={errors.tokenAmount && errors.tokenAmount.message}
							error={!!errors.tokenAmount}
							placeholder={`Enter amount for ${getValues('tokenName')}`}
							tokenName={getValues('tokenName')}
						/>
					</div>
					<TextInputField
						label='Write a comment'
						id='comment'
						{...register('comment')}
						placeholder='Enter text'
					/>
				</>
			)}
		</FormWrapper>
	)
}

interface Props {
	goNextStep: () => void
	goBackStep: () => void
}

export const TradeDetails = ({ goNextStep, goBackStep }: Props) => {
	const {
		getValues,
		watch,
		trigger,
		formState: { isValid },
	} = useFormContext<TradeFormStepsProps>()
	const watchLookingForType = watch('lookingForType', undefined)

	return (
		<ContentCardWrapper>
			<ContentCard>
				<ContentCardTitle>What are you looking for?</ContentCardTitle>
				<ContentCardSubtitle>
					{!watchLookingForType
						? "Define if you'd like any specific items or if you are open to any offers"
						: "Select the collections or coins you'd like to receive in an offer"}
				</ContentCardSubtitle>
				{!watchLookingForType ? (
					<TradeDetailsCollectionSelector />
				) : (
					<TradeDetailsForm />
				)}
			</ContentCard>

			{/* Footer Navigation Section */}
			<NavigationFooter
				goBackStep={goBackStep}
				goNextStep={async () => {
					const isValidTokenAmount = await trigger(['tokenAmount'])
					if (isValidTokenAmount) {
						goNextStep()
					}
				}}
				isNextButtonDisabled={!getValues('lookingForType') || !isValid}
			/>
		</ContentCardWrapper>
	)
}
