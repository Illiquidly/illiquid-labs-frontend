import React from 'react'
import { useTranslation } from 'next-i18next/pages'

import NiceModal, { useModal } from '@ebay/nice-modal-react'

import { ModalCloseIcon } from 'assets/icons/modal'

import {
	Button,
	Modal,
	RadioInputGroupProvider,
	MultiSelectInput,
	SelectChip,
} from 'components/ui'

import RadioCard, { RadioCardText } from 'components/ui/radio/RadioCardInput'

import useVerifiedCollections from 'hooks/query/useVerifiedCollections'

import {
	Controller,
	FormProvider,
	useFieldArray,
	useForm,
} from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { MultiSelectAccordionInputOption } from 'components/ui/multi-select-accordion-input/MultiSelectAccordionInput'
import { TextAreaField, TokenInputField } from 'components/form'
import { ModalLayoutContainer } from 'components/layout'
import { TradeDetailsStepSchema } from 'constants/validation-schemas/trade'
import { FieldLabel } from 'components/form/components'
import { LOOKING_FOR_TYPE } from 'constants/trade'
import {
	ModalBody,
	ModalContainer,
	ModalHeader,
	ModalContent,
	ModalActions,
} from './EditModal.styled'

import { LookingFor } from 'types/trade'
import { ModalCloseButton } from 'components/listing-modals'

export interface EditModalProps {
	initialLookingFor?: LookingFor[]
	initialComment?: string
	lookingForItemsLimit?: number
	initialAmount?: string
}

export interface EditModalResult {
	nftsWanted: string[]
	comment: string
	tokenAmount: string
	tokenName: string
	denom: string
	lookingForType: LOOKING_FOR_TYPE
}

export interface EditModalPropsState {
	lookingForType: LOOKING_FOR_TYPE
	collection: string
	collections: MultiSelectAccordionInputOption[]
	tokenAmount: string
	tokenName: string
	comment: string
}

const EditModal = NiceModal.create(
	({ initialLookingFor, initialComment }: EditModalProps) => {
		const { data: verifiedCollections } = useVerifiedCollections()
		const modal = useModal()

		const { t } = useTranslation(['common', 'trade-listings'])


		const formMethods = useForm<EditModalPropsState>({
			mode: 'all',
			resolver: yupResolver(TradeDetailsStepSchema),
			defaultValues: {
				lookingForType: (initialLookingFor ?? []).length
					? LOOKING_FOR_TYPE.SPECIFIC
					: LOOKING_FOR_TYPE.ANY,
				comment: initialComment ?? '',
				collections: (initialLookingFor ?? [])
					.filter(x => x.collectionAddress)
					.map(({ collectionAddress, collectionName }) => ({
						label: collectionName as string,
						value: collectionAddress as string,
					})),
				tokenName: 'Luna',
				tokenAmount: (initialLookingFor ?? []).find(x => x.amount)?.amount ?? '',
			},
		})

		const {
			register,
			setValue,
			getValues,
			watch,
			control,
			formState: { errors },
		} = formMethods

		const { remove } = useFieldArray({
			control,
			name: 'collections',
		})

		const onSubmit = ({
			lookingForType,
			collections,
			comment,
			tokenAmount,
			tokenName,
		}) => {
			modal.resolve({
				nftsWanted: collections.map(({ value }) => value),
				comment,
				tokenAmount,
				tokenName,
				lookingForType,
			} as EditModalResult)
			modal.remove()
		}

		return (
			<Modal isOverHeader isOpen={modal.visible} onCloseModal={modal.remove}>
				<ModalContainer>
					<ModalLayoutContainer>
						<ModalContent>
							<ModalHeader>
								{t('trade-listings:edit-modal.title')}
								<ModalCloseButton onClick={modal.remove}>
								<ModalCloseIcon />
							</ModalCloseButton>
							</ModalHeader>
							<FormProvider {...formMethods}>
								<form onSubmit={formMethods.handleSubmit(onSubmit)}>
									<ModalBody>
										<RadioInputGroupProvider
											value={watch('lookingForType')}
											name={register('lookingForType').name}
											onChange={e =>
												setValue('lookingForType', e.target.value as LOOKING_FOR_TYPE)
											}
										>
											<div className='flex flex-col gap-4 mb-6'>
												<RadioCard value={LOOKING_FOR_TYPE.SPECIFIC}>
													<RadioCardText>
														{t('trade-listings:edit-modal.specific-collections-tokens')}
													</RadioCardText>
												</RadioCard>
												<RadioCard value={LOOKING_FOR_TYPE.ANY}>
													<RadioCardText>
														{t('trade-listings:edit-modal.open-to-any-offers')}
													</RadioCardText>
												</RadioCard>
											</div>
										</RadioInputGroupProvider>

										{watch('lookingForType') === LOOKING_FOR_TYPE.SPECIFIC && (
											<div className='flex flex-col gap-6'>
												<div className='flex flex-col'>
													<FieldLabel htmlFor='collections'>
														{t('trade-listings:edit-modal:interested-in')}
													</FieldLabel>
													<Controller
														name='collections'
														control={control}
														render={({ field: { value, onChange, onBlur } }) => (
															<MultiSelectInput
																error={!!errors.collections}
																placeholder={t('trade-listings:edit-modal:interested-in')}
																dropdownTitle={t('trade-listings:edit-modal:nft-name')}
																value={value}
																onBlur={onBlur}
																onChange={onChange}
																dismissOnOutsideClick
																options={(verifiedCollections ?? []).map(collection => ({
																	label: collection.collectionName,
																	value: collection.collectionAddress,
																}))}
															/>
														)}
													/>
													{Boolean(watch('collections')?.length) && (
														<div className='flex mt-4 flex-wrap gap-[4.3px]'>
															{watch('collections').map(({ label, value }, index) => (
																<SelectChip
																	key={value}
																	text={label}
																	onRemove={() => remove(index)}
																/>
															))}
														</div>
													)}
												</div>

												<TokenInputField
													label={t('trade-listings:edit-modal:tokens-interested-in')}
													id='tokenAmount'
													{...register('tokenAmount')}
													fieldError={
														errors.tokenAmount &&
														t(`common:errors.${errors.tokenAmount.message}`)
													}
													error={!!errors.tokenAmount}
													placeholder={t(
														'trade-listings:edit-modal:enter-amount-placeholder',
														{
															tokenName: getValues('tokenName'),
														}
													)}
													tokenName={getValues('tokenName')}
												/>
											</div>
										)}

										<TextAreaField
											label={t('trade-listings:edit-modal:write-comment')}
											id='comment'
											style={{ height: '128px' }}
											{...register('comment')}
											placeholder={t('trade-listings:edit-modal:write-comment')}
										/>
										<ModalActions>
											<Button variant='secondary' fullWidth onClick={modal.remove}>
												{t('trade-listings:edit-modal.discard-changes')}
											</Button>
											<Button variant='gradient' fullWidth type='submit'>
												{t('trade-listings:edit-modal.update-listing')}
											</Button>
										</ModalActions>
									</ModalBody>
								</form>
							</FormProvider>
						</ModalContent>
					</ModalLayoutContainer>
				</ModalContainer>
			</Modal>
		)
	}
)
export default EditModal
