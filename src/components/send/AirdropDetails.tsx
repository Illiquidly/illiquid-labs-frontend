import Image from 'next/image'
import airdropFolderImage from 'assets/images/airdrop-folder.webp'
import selectNftsImage from 'assets/images/select-nfts.webp'
import React from 'react'
import { useFormContext } from 'react-hook-form'
import { mapWithConcurrency } from 'utils/js/mapWithConcurrency'
import {
	FileDropZone,
	RadioCard as RadioCardSelector,
	RadioInputGroupProvider,
	UploadProgressBar,
} from 'components/ui'
import If from 'components/core/if-statement'

import RadioCard, { RadioCardText } from 'components/ui/radio/RadioCardInput'
import useIsMobile from 'hooks/react/useIsMobile'

import { NavigationFooter } from 'components/shared/navigation-footer'
import { AIRDROP_TYPE } from 'constants/sendTypes'
import { SendFormStepsProps } from 'types/send'
import { UploadIcon } from 'assets/icons/mixed'
import { readCSVFile } from 'utils/js/readCSVFile'
import { NFT } from 'services/api/walletNFTsService'
import { isValidTerraAddress } from 'utils/blockchain/isValidAddress'
import * as ROUTES from 'constants/routes'
import { LinkButton } from 'components/link'
import { SelectedNFTs, SelectNFTsEmpty } from './SelectNFTs'
import {
	CompactContentCard,
	ContentCardSubtitle,
	ContentCardTitle,
	ContentCardWrapper,
	FormWrapper,
	StackedRadioWrapper,
} from 'components/create-listing'

const AirdropDetailsSelector = () => {
	const { register, setValue, getValues } = useFormContext<SendFormStepsProps>()
	const isMobile = useIsMobile()

	return (
		<div className='flex gap-2'>
			<If condition={isMobile}>
				<If.Then>
					<RadioInputGroupProvider
						value={getValues('airdropType')}
						name={register('airdropType').name}
						onChange={e => setValue('airdropType', e.target.value as AIRDROP_TYPE)}
					>
						<StackedRadioWrapper>
							<RadioCard value={AIRDROP_TYPE.CSV}>
								<RadioCardText>Upload a CSV file</RadioCardText>
							</RadioCard>

							<RadioCard value={AIRDROP_TYPE.PARTICIPANTS}>
								<RadioCardText>Choose NFT’s and recipients</RadioCardText>
							</RadioCard>
						</StackedRadioWrapper>
					</RadioInputGroupProvider>
				</If.Then>

				<If.Else>
					<RadioCardSelector
						value={AIRDROP_TYPE.CSV}
						title='Upload a CSV file'
						Image={
							<Image
								src={airdropFolderImage}
								width={122}
								height={122}
								alt=''
								className='size-[122px] object-contain'
							/>
						}
						{...register('airdropType')}
					/>
					<RadioCardSelector
						value={AIRDROP_TYPE.PARTICIPANTS}
						title='Choose NFT’s and recipients'
						Image={
							<Image
								src={selectNftsImage}
								width={122}
								height={122}
								alt=''
								className='size-[122px] object-contain'
							/>
						}
						{...register('airdropType')}
					/>
				</If.Else>
			</If>
		</div>
	)
}

const AirdropDetailsForm = () => {
	const {
		watch,
		setValue,
		setError,
		formState: { errors },
	} = useFormContext<SendFormStepsProps>()
	const airdropType = watch('airdropType', undefined)
	const selectedNFTs = watch('selectedNFTs')
	const onDropAccepted = React.useCallback(
		(files: (File & { parsedNFTs: (NFT & { recipient: string })[] })[]) => {
			const [file] = files

			setValue('fileName', file.name)
			setValue('selectedNFTs', file.parsedNFTs, { shouldValidate: true })
		},
		[],
	)

	const onDropRejected = React.useCallback(errs => {
		const [{ message }] = (errs ?? [])
			.flatMap(err => err.errors)
			.flatMap(err => err.errors)

		setError('selectedNFTs', { message })
	}, [])

	const getFilesFromEvent = async (input: any[] | any) => {
		const fileList = input?.target?.files
			? input.target.files
			: input.map(fi => fi.getFile())

		return mapWithConcurrency(
			fileList,
			async (file: File & { parsedNFTs: (NFT & { recipient?: string })[] }) => {
				const result = await readCSVFile(file)

				const { data } = result as unknown as {
					data: (NFT & { recipient?: string })[]
				}

				// eslint-disable-next-line no-param-reassign
				file.parsedNFTs = data ?? []

				return file
			},
			1,
		)
	}

	const validator = (
		csvFile: File & { parsedNFTs: (NFT & { recipient?: string })[] },
	) => {
		if (!csvFile) {
			return null
		}

		if (!(csvFile.parsedNFTs ?? []).length) {
			return [
				{
					file: csvFile,
					errors: [{ message: 'CSV contains no values', code: 400 }],
				},
			]
		}

		if (
			!(csvFile.parsedNFTs ?? []).every(
				nft => nft.collectionAddress && nft.recipient && nft.tokenId,
			)
		) {
			return [
				{
					file: csvFile,
					errors: [{ message: 'CSV contains invalid fields.', code: 400 }],
				},
			]
		}

		if (
			!(csvFile.parsedNFTs ?? []).every(
				nft =>
					isValidTerraAddress(nft.recipient ?? '') &&
					isValidTerraAddress(nft.collectionAddress),
			)
		) {
			return [
				{
					file: csvFile,
					errors: [{ message: 'CSV contains invalid addresses', code: 400 }],
				},
			]
		}

		return null
	}

	return (
		<FormWrapper>
			<ContentCardTitle>What happens next?</ContentCardTitle>
			<ContentCardSubtitle>
				{airdropType === 'csv'
					? 'Simply upload a CSV file with all of the correct information and we’ll take care of the rest. Download the sample file below if you need help knowing how to format the CSV file.'
					: 'We’ll take you through everything in the Wizard. Choose the NFT in your wallet you want to include in the airdrop and then enter the wallet addresses that you want to send the NFT to.'}
			</ContentCardSubtitle>
			{airdropType === AIRDROP_TYPE.CSV && (
				<div>
					<div className='flex mt-5'>
						<LinkButton href={ROUTES.SENDER_CSV_TEMPLATE} variant='secondary'>
							Download a template CSV file
						</LinkButton>
					</div>

					<div className='mt-7'>
						<ContentCardTitle>Upload CSV file</ContentCardTitle>
					</div>

					{watch('selectedNFTs').length ? (
						<div className='flex mt-2 mb-6 h-[76px]'>
							<UploadProgressBar
								onDismiss={() => setValue('selectedNFTs', [], { shouldValidate: true })}
								title={watch('fileName')}
								progress={100}
							/>
						</div>
					) : (
						<div className='flex mt-2 mb-6 h-[207px]'>
							<FileDropZone
								maxFiles={1}
								maxSize={5 * 10 ** 6}
								accept={{ 'text/csv': ['.csv'] }}
								validator={validator as any}
								getFilesFromEvent={getFilesFromEvent as any}
								onDropRejected={onDropRejected}
								onDropAccepted={onDropAccepted as any}
							>
								<div className='flex flex-1 cursor-pointer flex-col justify-center items-center gap-4'>
									<div className='flex items-center justify-center w-11 h-11 rounded-full bg-white/10'>
										<UploadIcon />
									</div>
									<div className='flex flex-col items-center gap-2'>
										<div className='flex font-body font-normal text-base leading-6'>
											Click or drag a file to upload
										</div>
										<div className='font-body font-normal text-sm leading-5 text-gray600'>
											CSV (max. 5MB)
										</div>
										{errors.selectedNFTs?.message && (
											<div className='text-sm text-error100'>
												{errors.selectedNFTs?.message}
											</div>
										)}
									</div>
								</div>
							</FileDropZone>
						</div>
					)}
				</div>
			)}
			{airdropType === AIRDROP_TYPE.PARTICIPANTS &&
				(selectedNFTs.length ? (
					<SelectedNFTs />
				) : (
					<div className='flex flex-col items-center mb-6'>
						<SelectNFTsEmpty />
					</div>
				))}
		</FormWrapper>
	)
}

interface Props {
	goNextStep: () => void
	goBackStep: () => void
}

export const AirdropDetails = ({ goNextStep, goBackStep }: Props) => {
	const {
		getValues,
		watch,
		formState: { isValid },
	} = useFormContext<SendFormStepsProps>()
	const airdropType = watch('airdropType', undefined)

	return (
		<ContentCardWrapper>
			<CompactContentCard>
				{!airdropType ? (
					<>
						<ContentCardTitle>What do you want to do?</ContentCardTitle>
						<ContentCardSubtitle>
							You can upload a CSV of NFT ID’s and wallet addresses, or you can use our
							Airdrop Wizard to enter the information here.
						</ContentCardSubtitle>
						<AirdropDetailsSelector />
					</>
				) : (
					<AirdropDetailsForm />
				)}
			</CompactContentCard>
			{/* Footer Navigation Section */}
			<NavigationFooter
				goBackStep={goBackStep}
				goNextStep={goNextStep}
				isBackButtonDisabled
				isNextButtonDisabled={!getValues('airdropType') || !isValid}
			/>
		</ContentCardWrapper>
	)
}
