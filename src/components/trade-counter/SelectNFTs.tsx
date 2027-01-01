import Image from 'next/image'
import selectNftsImage from 'assets/images/select-nfts.webp'
import { AttributeCardName } from 'components/ui'
import { WalletIcon } from 'assets/icons/mixed'
import {
	Button,
	AttributeCardContainer,
	AttributeCardValue,
} from 'components/ui'
import { CARD_BASE } from 'components/create-listing'
import useAddress from 'hooks/useAddress'
import NiceModal from '@ebay/nice-modal-react'
import { asyncAction } from 'utils/js/asyncAction'
import { MyNFTsModal } from 'components/shared'
import { NFT } from 'services/api/walletNFTsService'
import { useFormContext } from 'react-hook-form'
import ImagePlaceholder from 'assets/images/ImagePlaceholder'
import { TextAreaField, TokenInputField } from 'components/form'
import { TradeCounterForm } from 'types/trade-counter'
import { cn } from 'utils/cn'
import { FallbackImage } from 'components/ui/fallback-image'

export default function SelectNFTs() {
	const myAddress = useAddress()
	const {
		setValue,
		getValues,
		register,
		watch,
		formState: { isValid, errors },
		trigger,
	} = useFormContext<TradeCounterForm>()

	const handleSelectMyNFTs = async () => {
		const [, NFTs] = await asyncAction<NFT[]>(
			NiceModal.show(MyNFTsModal, {
				selectedNFTs: getValues('selectedNFTs'),
				title: 'My NFTs',
				addNFTsButtonLabel: 'Add NFTs to Offer',
			}),
		)

		if (NFTs) {
			setValue('selectedNFTs', NFTs)
			trigger('selectedNFTs')
		}
	}

	return (
		<div className={cn(CARD_BASE, 'flex-col p-3 gap-4')}>
			<AttributeCardContainer className='!items-start w-full'>
				<div className='w-full'>
					<AttributeCardName>You offer as</AttributeCardName>
					<AttributeCardValue className='!items-center overflow-hidden'>
						<WalletIcon width='20px' height='20px' color='#FFFFFF' />
						<div className='ml-2 flex-1'>{myAddress ?? ''}</div>
					</AttributeCardValue>
				</div>
			</AttributeCardContainer>
			<div className='w-full flex flex-col justify-center items-center p-4 bg-dark400 border border-solid border-dark500 shadow-small rounded-lg'>
				{watch('selectedNFTs').length ? (
					<div className='flex w-full flex-col'>
						<div className='flex w-full justify-between'>
							<div className='flex flex-1 flex-col self-start'>
								<div className='flex'>
									<div className='font-body font-semibold text-xl leading-8 text-gray1000'>
										{"Selected NFT's"}
									</div>
								</div>
								{/* <div className='mt-2 self-start'>
            									<Subtitle>
            										{"Explain what sets you and your NFTs apart"}
            									</Subtitle>
            								</div> */}
							</div>
							<div className='ml-auto flex items-center'>
								<Button onClick={handleSelectMyNFTs} variant='dark'>
									Select more
								</Button>
							</div>
						</div>
						<div>
							<div className='grid mt-2 grid-cols-[repeat(auto-fit,minmax(65px,1fr))] auto-rows-max rounded-lg gap-2'>
								{watch('selectedNFTs').map(nft => (
									<div
										className='aspect-square overflow-hidden rounded flex items-center justify-center'
										key={`${nft.collectionAddress}_${nft.tokenId}`}
									>
										{nft?.imageUrl?.every(img => img === '') ? (
											<div className='flex max-w-[61px] max-h-[61px]'>
												<ImagePlaceholder width='100%' height='100%' />
											</div>
										) : (
											<FallbackImage
												className='max-w-full max-h-full overflow-hidden z-listing-img absolute transition-transform duration-200 hover:scale-[1.02] static rounded-lg'
												src={nft?.imageUrl ?? []}
											/>
										)}
									</div>
								))}
							</div>
						</div>
					</div>
				) : (
					<>
						<Image
							src={selectNftsImage}
							width={92}
							height={100}
							alt=''
							className='h-[99.84px] w-[91.59px] object-contain'
						/>
						<div className='text-center'>
							<div className='font-body font-semibold text-xl leading-8 text-gray1000'>
								Select at least one item
							</div>
						</div>
						{/* <div className='mt-2 text-center'>
            							<Subtitle>
            								{"Explain what sets you and your NFTs apart"}
            							</Subtitle>
            						</div> */}

						<div className='mt-2.5'>
							<Button
								onClick={handleSelectMyNFTs}
								className='min-w-[140px]'
								variant='gradient'
							>
								Pick NFTs
							</Button>
						</div>
					</>
				)}
			</div>

			<div>
				<TokenInputField
					label='Token I’d like to offer'
					id='tokenAmount'
					{...register('tokenAmount')}
					placeholder={`Enter amount for ${getValues('tokenName')}`}
					fieldError={errors.tokenAmount && errors.tokenAmount.message}
					error={!!errors.tokenAmount}
					tokenName={getValues('tokenName')}
				/>

				<div className='flex flex-col'>
					<TextAreaField
						label='Write a comment'
						id='comment'
						style={{ height: '128px' }}
						{...register('comment')}
						placeholder='Enter text'
					/>
				</div>
			</div>

			<Button
				disabled={!isValid}
				type='submit'
				variant='gradient'
				size='extraLarge'
			>
				Review Offer
			</Button>
		</div>
	)
}
