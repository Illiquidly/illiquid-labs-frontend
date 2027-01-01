import { MouseEvent } from 'react'
import NiceModal from '@ebay/nice-modal-react'
import { useTranslation } from 'next-i18next/pages'
import { FieldValues, useFormContext } from 'react-hook-form'

import TradeAssetImage from 'assets/images/TradeAsset'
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
export interface SelectNFTsFormValues extends FieldValues {
	coverNFT: NFT
	selectedNFTs: NFT[]
}

/** Translation namespaces used by trade, loan, and raffle create flows. */
export type CreateListingTranslationNamespace = 'trade' | 'loan' | 'raffle'

/** Props for the shared create-listing NFT selection step. */
export interface SelectNFTsProps {
	goNextStep: () => void
	goBackStep: () => void
	translationNamespace: CreateListingTranslationNamespace
	addNFTsButtonLabel: string
}

interface ListOfSelectedNFTsProps extends SelectNFTsProps {}

const ListOfSelectedNFTs = ({
	goBackStep,
	goNextStep,
	translationNamespace,
	addNFTsButtonLabel,
}: ListOfSelectedNFTsProps) => {
	const { setValue, getValues, watch } = useFormContext<SelectNFTsFormValues>()
	const { t } = useTranslation(['common', translationNamespace])
	const selectedCoverNFT = watch('coverNFT') || getValues('selectedNFTs')[0]
	const selectedNFTs = getValues('selectedNFTs')

	const handleSelectMore = async (e: MouseEvent<HTMLButtonElement>) => {
		e.preventDefault()

		const [, NFTs] = await asyncAction<NFT[]>(
			NiceModal.show(MyNFTsModal, {
				selectedNFTs,
				title: t('common:my-nfts'),
				addNFTsButtonLabel: t(addNFTsButtonLabel),
			} as MyNFTsModalProps)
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
							{t(`${translationNamespace}:select-NFTs.selected-nfts`)}
							<ContentCardTitleChip>
								{t('common:nft', { count: selectedNFTs.length })}
							</ContentCardTitleChip>
						</SelectNFTsContentCardTitle>
						<SelectNFTsContentCardSubtitle className='text-left'>
							{t(`${translationNamespace}:select-NFTs.selected-nfts-description`)}
						</SelectNFTsContentCardSubtitle>
					</div>
					<Button
						className='mt-2 sm:mt-0 sm:ml-auto'
						variant='dark'
						onClick={handleSelectMore}
					>
						{t('common:buttons.select-more')}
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
	translationNamespace: CreateListingTranslationNamespace
	addNFTsButtonLabel: string
}

const SelectNFTsEmpty = ({
	translationNamespace,
	addNFTsButtonLabel,
}: SelectNFTsEmptyProps) => {
	const { t } = useTranslation(['common', translationNamespace])
	const { setValue, getValues } = useFormContext<SelectNFTsFormValues>()

	const handleSelectNFTs = async (e: MouseEvent<HTMLButtonElement>) => {
		e.preventDefault()
		const [, NFTs] = await asyncAction<NFT[]>(
			NiceModal.show(MyNFTsModal, {
				selectedNFTs: getValues('selectedNFTs'),
				title: t('common:my-nfts'),
				addNFTsButtonLabel: t(addNFTsButtonLabel),
			} as MyNFTsModalProps)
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
				<TradeAssetImage />
			</AssetImageContainer>

			<div className='mb-0.5'>
				<SelectNFTsContentCardTitle>
					{t(`${translationNamespace}:select-NFTs.question`)}
				</SelectNFTsContentCardTitle>
			</div>
			<div className='mb-4'>
				<SelectNFTsContentCardSubtitle>
					{t(`${translationNamespace}:select-NFTs.add-instruction`)}
				</SelectNFTsContentCardSubtitle>
			</div>

			<Button
				className='min-w-[140px]'
				onClick={handleSelectNFTs}
				fullWidth
				variant='gradient'
			>
				<span className='text-sm font-medium text-gray900'>
					{t(`${translationNamespace}:select-NFTs.select-nfts`)}
				</span>
			</Button>
		</SelectNFTsContentCard>
	)
}

/** Shared NFT selection step for trade, loan, and raffle create flows. */
export const SelectNFTs = ({
	goNextStep,
	goBackStep,
	translationNamespace,
	addNFTsButtonLabel,
}: SelectNFTsProps) => {
	const { watch } = useFormContext<SelectNFTsFormValues>()
	const watchSelectedNFTs = watch('selectedNFTs')

	if (watchSelectedNFTs.length === 0) {
		return (
			<SelectNFTsEmpty
				translationNamespace={translationNamespace}
				addNFTsButtonLabel={addNFTsButtonLabel}
			/>
		)
	}

	return (
		<ListOfSelectedNFTs
			goBackStep={goBackStep}
			goNextStep={goNextStep}
			translationNamespace={translationNamespace}
			addNFTsButtonLabel={addNFTsButtonLabel}
		/>
	)
}
