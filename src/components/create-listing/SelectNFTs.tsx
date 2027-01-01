import Image from 'next/image'
import selectNftsImage from 'assets/images/select-nfts.webp'
import { MouseEvent } from 'react'
import NiceModal from '@ebay/nice-modal-react'
import { FieldValues, useFormContext } from 'react-hook-form'

import { Button } from 'components/ui'
import { MyNFTsModal } from 'components/shared/modals/my-nfts-modal'
import { NFT } from 'services/api/walletNFTsService'
import { asyncAction } from 'utils/js/asyncAction'
import { MyNFTsModalProps } from 'components/shared/modals/my-nfts-modal/MyNFTsModal'
import { NavigationFooter } from 'components/shared/navigation-footer'
import { NFTCard } from 'components/shared'
import {
	AssetImageContainer,
	ContentCardTitleChip,
	ListOfSelectedNFTsCard,
	ListOfSelectedNFTsHeader,
	SelectNFTsCardsContainer,
	SelectNFTsContentCard,
	SelectNFTsContentCardSubtitle,
	SelectNFTsContentCardTitle,
} from 'components/create-listing'

/** Form fields required by the create-listing NFT picker. */
interface SelectNFTsFormValues extends FieldValues {
	coverNFT: NFT
	selectedNFTs: NFT[]
}

/** Create-listing flows that share the NFT selection step. */
type CreateListingType = 'trade' | 'loan' | 'raffle'

const SELECT_NFTS_COPY = {
	trade: {
		question: 'Which NFTs are you looking to trade',
		addInstruction: 'Add them here by clicking below',
		selectNfts: 'Select NFTs',
		selectedNfts: "Selected NFT's",
		selectedNftsDescription: 'These items will be included in the trade listing',
	},
	loan: {
		question: 'Which NFTs are you looking to provide as collateral',
		addInstruction: 'Add them here by clicking below',
		selectNfts: 'Select NFTs',
		selectedNfts: "Selected NFT's",
		selectedNftsDescription: 'These items will be included in the loan listing',
	},
	raffle: {
		question: 'Which NFTs are you looking to raffle',
		addInstruction: 'Add them here by clicking below',
		selectNfts: 'Select NFTs',
		selectedNfts: "Selected NFT's",
		selectedNftsDescription: 'These items will be included in the raffle listing',
	},
} as const

/** Props for the shared create-listing NFT selection step. */
interface SelectNFTsProps {
	goNextStep: () => void
	goBackStep: () => void
	listingType: CreateListingType
	addNFTsButtonLabel: string
}

interface ListOfSelectedNFTsProps extends SelectNFTsProps {}

const ListOfSelectedNFTs = ({
	goBackStep,
	goNextStep,
	listingType,
	addNFTsButtonLabel,
}: ListOfSelectedNFTsProps) => {
	const { setValue, getValues, watch } = useFormContext<SelectNFTsFormValues>()
	const selectedCoverNFT = watch('coverNFT') || getValues('selectedNFTs')[0]
	const selectedNFTs = getValues('selectedNFTs')
	const copy = SELECT_NFTS_COPY[listingType]

	const handleSelectMore = async (e: MouseEvent<HTMLButtonElement>) => {
		e.preventDefault()

		const [, NFTs] = await asyncAction<NFT[]>(
			NiceModal.show(MyNFTsModal, {
				selectedNFTs,
				title: 'My NFTs',
				addNFTsButtonLabel,
			} as MyNFTsModalProps),
		)

		if (!NFTs) {
			return
		}

		const [defaultCoverNFT] = NFTs
		setValue('selectedNFTs', NFTs)
		setValue('coverNFT', defaultCoverNFT)
	}

	return (
		<div className='flex flex-col flex-1'>
			<ListOfSelectedNFTsCard>
				<ListOfSelectedNFTsHeader>
					<div>
						<SelectNFTsContentCardTitle className='text-left'>
							{copy.selectedNfts}
							<ContentCardTitleChip>
								{Number(selectedNFTs.length) === 1
									? `${selectedNFTs.length} NFT`
									: `${selectedNFTs.length} NFTs`}
							</ContentCardTitleChip>
						</SelectNFTsContentCardTitle>
						<SelectNFTsContentCardSubtitle className='text-left'>
							{copy.selectedNftsDescription}
						</SelectNFTsContentCardSubtitle>
					</div>
					<Button
						className='mt-2 sm:mt-0 sm:ml-auto'
						variant='dark'
						onClick={handleSelectMore}
					>
						Select More
					</Button>
				</ListOfSelectedNFTsHeader>
				<SelectNFTsCardsContainer>
					{selectedNFTs.map(selectedNFT => {
						const selectedNFTKey = `${selectedNFT.collectionAddress}_${selectedNFT.tokenId}`
						const coverNFTKey = `${selectedCoverNFT.collectionAddress}_${selectedCoverNFT.tokenId}`

						return (
							<NFTCard
								key={selectedNFTKey}
								{...selectedNFT}
								size='small'
								isCover={selectedNFTKey === coverNFTKey}
								hasCoverSelector
								onCardClick={() => setValue('coverNFT', selectedNFT)}
							/>
						)
					})}
				</SelectNFTsCardsContainer>
			</ListOfSelectedNFTsCard>
			{/* Footer Navigation Section */}
			<NavigationFooter
				goBackStep={goBackStep}
				goNextStep={goNextStep}
				isBackButtonDisabled
			/>
		</div>
	)
}

interface SelectNFTsEmptyProps {
	listingType: CreateListingType
	addNFTsButtonLabel: string
}

const SelectNFTsEmpty = ({
	listingType,
	addNFTsButtonLabel,
}: SelectNFTsEmptyProps) => {
	const { setValue, getValues } = useFormContext<SelectNFTsFormValues>()
	const copy = SELECT_NFTS_COPY[listingType]

	const handleSelectNFTs = async (e: MouseEvent<HTMLButtonElement>) => {
		e.preventDefault()
		const [, NFTs] = await asyncAction<NFT[]>(
			NiceModal.show(MyNFTsModal, {
				selectedNFTs: getValues('selectedNFTs'),
				title: 'My NFTs',
				addNFTsButtonLabel,
			} as MyNFTsModalProps),
		)

		if (!NFTs) {
			return
		}

		const [defaultCoverNFT] = NFTs
		setValue('selectedNFTs', NFTs)
		setValue('coverNFT', defaultCoverNFT)
	}

	return (
		<SelectNFTsContentCard>
			<AssetImageContainer>
				<Image
					src={selectNftsImage}
					width={175}
					height={189}
					alt=''
					className='h-[189px] w-[175px] object-contain'
				/>
			</AssetImageContainer>

			<div className='mb-0.5'>
				<SelectNFTsContentCardTitle>{copy.question}</SelectNFTsContentCardTitle>
			</div>
			<div className='mb-4'>
				<SelectNFTsContentCardSubtitle>
					{copy.addInstruction}
				</SelectNFTsContentCardSubtitle>
			</div>

			<Button
				className='min-w-[140px]'
				onClick={handleSelectNFTs}
				fullWidth
				variant='gradient'
			>
				<span className='text-sm font-medium text-gray900'>{copy.selectNfts}</span>
			</Button>
		</SelectNFTsContentCard>
	)
}

/** Shared NFT selection step for trade, loan, and raffle create flows. */
export const SelectNFTs = ({
	goNextStep,
	goBackStep,
	listingType,
	addNFTsButtonLabel,
}: SelectNFTsProps) => {
	const { watch } = useFormContext<SelectNFTsFormValues>()
	const watchSelectedNFTs = watch('selectedNFTs')

	if (watchSelectedNFTs.length === 0) {
		return (
			<SelectNFTsEmpty
				listingType={listingType}
				addNFTsButtonLabel={addNFTsButtonLabel}
			/>
		)
	}

	return (
		<ListOfSelectedNFTs
			goBackStep={goBackStep}
			goNextStep={goNextStep}
			listingType={listingType}
			addNFTsButtonLabel={addNFTsButtonLabel}
		/>
	)
}
