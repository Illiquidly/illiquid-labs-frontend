import { VerifiedIcon } from 'assets/icons/16pt'
import CheckedOutlineIcon from 'assets/icons/32pt/CheckedOutlineIcon'
import ImagePlaceholder from 'assets/images/ImagePlaceholder'
import { OverflowTip } from 'components/ui'
import { noop } from 'lodash'
import { useTranslation } from 'next-i18next/pages'
import React from 'react'
import { Img } from 'react-image'
import { cn } from 'utils/cn'

type SizeVariants = 'small' | 'medium'

interface NFTCardProps {
	checked?: boolean
	verified?: boolean
	onCardClick?: React.MouseEventHandler<HTMLDivElement>
	hasCoverSelector?: boolean
	name?: string
	collectionName?: string
	size?: SizeVariants
	imageUrl?: string[]
	isCover?: boolean
}

const checkedIconSizeBySizeVariant = {
	small: {
		width: '24px',
		height: '24px',
	},
	medium: {
		width: '32px',
		height: '32px',
	},
}

const verifiedMarginTopBySizeVariant = {
	small: 'mt-0',
	medium: 'mt-1.5',
}

function NFTCard({
	checked,
	verified,
	onCardClick,
	hasCoverSelector,
	name,
	collectionName,
	size = 'medium',
	isCover,
	imageUrl,
}: NFTCardProps) {
	const { t } = useTranslation('common')
	const isSmall = size === 'small'

	return (
		<div
			className={cn(
				'group relative block w-full cursor-pointer rounded-lg border-2 border-transparent max-sm:min-w-[200px]',
				checked
					? 'border-success600'
					: 'hover:border-[rgba(34,197,94,0.2)]'
			)}
			onClick={onCardClick}
		>
			<div className='relative flex aspect-square items-center justify-center overflow-hidden rounded-t-lg bg-neutral900'>
				{imageUrl?.every(img => img === '') ? (
					<ImagePlaceholder width='85px' height='80px' />
				) : (
					<Img
						src={imageUrl ?? []}
						className='absolute max-h-full max-w-full overflow-hidden transition-transform duration-200 hover:scale-[1.02]'
					/>
				)}
				{checked && (
					<div className='absolute right-2 top-2'>
						<CheckedOutlineIcon {...checkedIconSizeBySizeVariant[size]} />
					</div>
				)}

				{hasCoverSelector && (
					<div
						className={cn(
							"absolute left-3 top-2 min-w-[82px] cursor-pointer rounded-[42px] px-3 py-0.5 text-center font-['Heebo'] text-base font-medium leading-6",
							isCover ? 'block bg-success400' : 'hidden bg-dark300 max-md:block',
							'group-hover:block'
						)}
					>
						{isCover ? t('common:cover') : t('common:set-as-cover')}
					</div>
				)}
			</div>
			<div
				className={cn(
					'flex flex-col rounded-b-lg bg-secondary500',
					isSmall
						? 'h-[60px] bg-secondary600 px-[15px] pb-3 pt-2'
						: 'h-20 p-3'
				)}
			>
				<OverflowTip>
					<div
						className={cn(
							'font-bold tracking-[-0.02em] text-natural50',
							isSmall
								? 'text-base not-italic leading-6'
								: 'text-xl leading-7'
						)}
					>
						{name}
					</div>
				</OverflowTip>
				<div className='flex'>
					<OverflowTip>
						<div
							className={cn(
								isSmall
									? 'text-xs font-medium not-italic leading-4 text-natural500'
									: 'text-sm font-light leading-7 text-natural300'
							)}
						>
							{collectionName}
						</div>
					</OverflowTip>
					{verified && (
						<div className={cn('ml-1', verifiedMarginTopBySizeVariant[size])}>
							<VerifiedIcon />
						</div>
					)}
				</div>
			</div>
		</div>
	)
}

NFTCard.defaultProps = {
	isCover: false,
	checked: false,
	hasCoverSelector: false,
	verified: false,
	onCardClick: noop,
	name: '',
	collectionName: '',
	size: 'medium',
	imageUrl: [],
}

export default NFTCard
