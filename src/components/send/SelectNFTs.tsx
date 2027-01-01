import { useFormContext } from 'react-hook-form'
import NiceModal from '@ebay/nice-modal-react'
import SendAssetImage from 'assets/images/TradeAsset'
import { Button } from 'components/ui'
import { MyNFTsModal } from 'components/shared/modals/my-nfts-modal'
import { NFT } from 'services/api/walletNFTsService'
import { asyncAction } from 'utils/js/asyncAction'
import { MyNFTsModalProps } from 'components/shared/modals/my-nfts-modal/MyNFTsModal'
import { TradeFormStepsProps } from 'types'
import { NavigationFooter } from 'components/shared/navigation-footer'
import { SendFormStepsProps } from 'types/send'
import { NFTCard } from 'components/shared'
import {
	ContentCard,
	ContentCardSubtitle,
	ContentCardTitle,
	ContentCardTitleChip,
	ListOfSelectedNFTsCard,
	ListOfSelectedNFTsHeader,
	NFTCardsContainer,
	SendAssetImageContainer,
} from './SelectNFTs.styled'

interface ListOfSelectedNFTsProps {
	goNextStep: () => void
	goBackStep: () => void
}

export const SelectedNFTs = () => {
	const { setValue, watch } = useFormContext<SendFormStepsProps>()

	return (
		<>
			<ListOfSelectedNFTsHeader>
				<div>
					<ContentCardTitle className='text-left'>
						{"Selected NFT's"}
						<ContentCardTitleChip>
							{Number(watch('selectedNFTs').length) === 1
								? `${watch('selectedNFTs').length} NFT`
								: `${watch('selectedNFTs').length} NFTs`}
						</ContentCardTitleChip>
					</ContentCardTitle>
					<ContentCardSubtitle className='text-left'>
						{'These items will be included in the send transaction'}
					</ContentCardSubtitle>
				</div>
				<Button
					className='mt-2 sm:mt-0 sm:ml-auto'
					variant='dark'
					onClick={async e => {
						e.preventDefault()

						const [, NFTs] = await asyncAction<NFT[]>(
							NiceModal.show(MyNFTsModal, {
								selectedNFTs: watch('selectedNFTs'),
								title: 'My NFTs',
								addNFTsButtonLabel: 'Add NFTs to Send',
							} as MyNFTsModalProps),
						)

						if (NFTs) {
							setValue(
								'selectedNFTs',
								NFTs.map(nft => ({ ...nft, recipient: '' })),
								{
									shouldValidate: true,
								},
							)
						}
					}}
				>
					{'Select More'}
				</Button>
			</ListOfSelectedNFTsHeader>
			<NFTCardsContainer>
				{watch('selectedNFTs').map(selectedNFT => {
					return (
						<NFTCard
							key={`${selectedNFT.collectionAddress}_${selectedNFT.tokenId}`}
							{...selectedNFT}
							size='small'
						/>
					)
				})}
			</NFTCardsContainer>
		</>
	)
}

const ListOfSelectedNFTs = ({
	goBackStep,
	goNextStep,
}: ListOfSelectedNFTsProps) => {
	return (
		<div className='flex flex-col flex-1'>
			<ListOfSelectedNFTsCard>
				<SelectedNFTs />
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

export const SelectNFTsEmpty = () => {
	const { setValue, getValues } = useFormContext<TradeFormStepsProps>()

	return (
		<>
			<SendAssetImageContainer>
				<SendAssetImage />
			</SendAssetImageContainer>

			<div className='mb-0.5'>
				<ContentCardTitle>{'Which NFTs are you looking to send'}</ContentCardTitle>
			</div>
			<div className='mb-4'>
				<ContentCardSubtitle>
					{'Add them here by clicking below'}
				</ContentCardSubtitle>
			</div>

			<Button
				className='min-w-[140px]'
				onClick={async e => {
					e.preventDefault()
					const [, NFTs] = await asyncAction<NFT[]>(
						NiceModal.show(MyNFTsModal, {
							selectedNFTs: getValues('selectedNFTs'),
							title: 'My NFTs',
							addNFTsButtonLabel: 'Add NFTs to Send',
						} as MyNFTsModalProps),
					)

					if (NFTs) {
						const [defaultCoverNFT] = NFTs
						setValue('selectedNFTs', NFTs, { shouldValidate: true })
						setValue('coverNFT', defaultCoverNFT)
					}
				}}
				fullWidth
				variant='gradient'
			>
				<span className='text-sm font-medium text-gray900'>{'Select NFTs'}</span>
			</Button>
		</>
	)
}

interface Props {
	goNextStep: () => void
	goBackStep: () => void
}

export const SelectNFTs = ({ goNextStep, goBackStep }: Props) => {
	const { watch } = useFormContext<SendFormStepsProps>()
	const selectedNFTs = watch('selectedNFTs')

	return !selectedNFTs.length ? (
		<ContentCard>
			<SelectNFTsEmpty />
		</ContentCard>
	) : (
		<ListOfSelectedNFTs goBackStep={goBackStep} goNextStep={goNextStep} />
	)
}
