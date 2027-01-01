import { WalletIcon } from 'assets/icons/mixed'
import TradeAssetImage from 'assets/images/TradeAsset'
import { Button } from 'components/ui'
import { CARD_BASE } from 'components/create-listing'
import useAddress from 'hooks/useAddress'
import { useTranslation } from 'next-i18next/pages'
import React from 'react'
import NiceModal from '@ebay/nice-modal-react'
import { asyncAction } from 'utils/js/asyncAction'
import { MyNFTsModal } from 'components/shared'
import { NFT } from 'services/api/walletNFTsService'
import { useFormContext } from 'react-hook-form'
import ImagePlaceholder from 'assets/images/ImagePlaceholder'
import { TextAreaField, TokenInputField } from 'components/form'
import { cn } from 'utils/cn'
import {
	AttributeCard,
	AttributeName,
	AttributeValue,
	Grid,
	PreviewImage,
	PreviewImageContainer,
	SelectNFTsSection,
	Title,
} from './styled'

export default function SelectNFTs() {
	const { t } = useTranslation(['common', 'trade-listings'])
	const myAddress = useAddress()
	const {
		setValue,
		getValues,
		register,
		watch,
		formState: { isValid, errors },
		trigger,
	} = useFormContext()

	const handleSelectMyNFTs = async () => {
		const [, NFTs] = await asyncAction<NFT[]>(
			NiceModal.show(MyNFTsModal, {
				selectedNFTs: getValues('selectedNFTs'),
				title: t('common:my-nfts'),
				addNFTsButtonLabel: t('common:add-nfts-to-offer'),
			})
		)

		if (NFTs) {
			setValue('selectedNFTs', NFTs)
			trigger('selectedNFTs')
		}
	}

	return (
		<div className={cn(CARD_BASE, 'flex-col p-3 gap-4')}>
			<AttributeCard>
				<div className='w-full'>
					<AttributeName>
						{t('trade-listings:trade-counter.you-offer-as')}
					</AttributeName>
					<AttributeValue>
						<WalletIcon width='20px' height='20px' color='#FFFFFF' />
						<div className='ml-[9px] flex-1'>{myAddress ?? ''}</div>
					</AttributeValue>
				</div>
			</AttributeCard>
			<SelectNFTsSection>
				{watch('selectedNFTs').length ? (
					<div className='flex w-full flex-col'>
						<div className='flex w-full justify-between'>
							<div className='flex flex-1 flex-col self-start'>
								<div className='flex'>
									<Title>{t('trade-listings:trade-counter.selected-nfts')}</Title>
								</div>
								{/* <div className='mt-2 self-start'>
									<Subtitle>
										{t(
											'trade-listings:trade-counter.explain-what-sets-you-and-your-nfts-apart'
										)}
									</Subtitle>
								</div> */}
							</div>
							<div className='ml-auto flex items-center'>
								<Button onClick={handleSelectMyNFTs} variant='dark'>
									{t('trade-listings:trade-counter.select-more')}
								</Button>
							</div>
						</div>
						<div>
							<Grid>
								{watch('selectedNFTs').map(nft => (
									<PreviewImageContainer key={`${nft.collectionAddress}_${nft.tokenId}`}>
										{nft?.imageUrl?.every(img => img === '') ? (
											<div className='flex max-w-[61px] max-h-[61px]'>
												<ImagePlaceholder width='100%' height='100%' />
											</div>
										) : (
											<PreviewImage src={nft?.imageUrl ?? []} />
										)}
									</PreviewImageContainer>
								))}
							</Grid>
						</div>
					</div>
				) : (
					<>
						<TradeAssetImage height='99.84px' width='91.59px' />
						<div className='text-center'>
							<Title>
								{t('trade-listings:trade-counter.select-at-least-one-item')}
							</Title>
						</div>
						{/* <div className='mt-2 text-center'>
							<Subtitle>
								{t(
									'trade-listings:trade-counter.explain-what-sets-you-and-your-nfts-apart'
								)}
							</Subtitle>
						</div> */}

						<div className='mt-[10px]'>
							<Button
								onClick={handleSelectMyNFTs}
								className='min-w-[140px]'
								variant='gradient'
							>
								{t('trade-listings:trade-counter.pick-nfts')}
							</Button>
						</div>
					</>
				)}
			</SelectNFTsSection>

			<div>
				<TokenInputField
					label={t('trade-listings:trade-counter.tokens-i-would-like-to-offer')}
					id='tokenAmount'
					{...register('tokenAmount')}
					placeholder={t('trade-listings:trade-counter.enter-amount', {
						currency: getValues('tokenName'),
					})}
					fieldError={
						errors.tokenAmount && t(`common:errors.${errors.tokenAmount.message}`)
					}
					error={!!errors.tokenAmount}
					tokenName={getValues('tokenName')}
				/>

				<div className='flex flex-col'>
					<TextAreaField
						label={t('trade-listings:trade-counter.write-a-comment')}
						id='comment'
						style={{ height: '128px' }}
						{...register('comment')}
						placeholder={t('trade-listings:trade-counter.enter-text')}
					/>
				</div>
			</div>

			<Button
				disabled={!isValid}
				type='submit'
				variant='gradient'
				size='extraLarge'
			>
				{t('trade-listings:trade-counter.review-offer')}
			</Button>
		</div>
	)
}
