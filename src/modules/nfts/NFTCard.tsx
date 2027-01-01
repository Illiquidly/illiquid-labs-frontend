import { ReactNode } from 'react'

import { VerifiedIcon } from 'assets/icons/16pt/VerifiedIcon'
import { CheckedOutlineIcon } from 'assets/icons/32pt/CheckedOutlineIcon'
import { OverflowTip } from 'components/ui/OverflowTip'
import { cn } from 'utils/cn'
import { NFTImage } from './NFTImage'
import { NFT } from './types'

const STYLE_BY_SIZE = {
	small: {
		checkedIconSize: '24px',
		caption: 'h-[60px] bg-secondary600 px-4 pb-3 pt-2',
		name: 'text-base leading-6',
		collection: 'text-xs font-medium leading-4 text-natural500',
		verifiedIcon: 'mt-0',
	},
	medium: {
		checkedIconSize: '32px',
		caption: 'h-20 p-3',
		name: 'text-xl leading-7',
		collection: 'text-sm font-light leading-7 text-natural300',
		verifiedIcon: 'mt-1.5',
	},
}

type Size = keyof typeof STYLE_BY_SIZE

interface ArtworkProps {
	size: Size
	imageUrl?: string[]
	isChecked: boolean
	children?: ReactNode
}

const Artwork = ({ size, imageUrl, isChecked, children }: ArtworkProps) => {
	const { checkedIconSize } = STYLE_BY_SIZE[size]

	return (
		<div className='relative flex aspect-square items-center justify-center overflow-hidden rounded-t-lg bg-neutral900'>
			<NFTImage
				imageUrl={imageUrl}
				placeholderClassName='h-[80px] w-[85px]'
				className='absolute max-h-full max-w-full overflow-hidden transition-transform duration-200 hover:scale-[1.02]'
			/>
			{isChecked && (
				<div className='absolute right-2 top-2'>
					<CheckedOutlineIcon width={checkedIconSize} height={checkedIconSize} />
				</div>
			)}
			{children}
		</div>
	)
}

/** Marks the cover of a listing. On other NFTs it shows on hover and offers to make them the cover. */
const CoverLabel = ({ isCover }: { isCover: boolean }) => (
	<div
		className={cn(
			'absolute left-3 top-2 min-w-[82px] cursor-pointer rounded-full px-3 py-0.5 text-center font-heebo text-base font-medium leading-6',
			isCover ? 'block bg-success400' : 'hidden bg-dark300 max-md:block',
			'group-hover:block',
		)}
	>
		{isCover ? 'cover' : 'set as cover'}
	</div>
)

interface CaptionProps {
	size: Size
	name: string
	collectionName: string
	isVerified: boolean
}

const Caption = ({ size, name, collectionName, isVerified }: CaptionProps) => {
	const style = STYLE_BY_SIZE[size]

	return (
		<div
			className={cn('flex flex-col rounded-b-lg bg-secondary500', style.caption)}
		>
			<OverflowTip>
				<div
					className={cn('font-bold tracking-[-0.02em] text-natural50', style.name)}
				>
					{name}
				</div>
			</OverflowTip>
			<div className='flex'>
				<OverflowTip>
					<div className={style.collection}>{collectionName}</div>
				</OverflowTip>
				{isVerified && (
					<div className={cn('ml-1', style.verifiedIcon)}>
						<VerifiedIcon />
					</div>
				)}
			</div>
		</div>
	)
}

interface Props {
	nft: NFT
	size?: Size
	isChecked?: boolean
	isVerified?: boolean
	/** Marks the cover, and offers the other NFTs as one. */
	hasCoverSelector?: boolean
	isCover?: boolean
	onClick?: () => void
}

/** NFT artwork with its name and collection, for picking NFTs. */
export const NFTCard = ({
	nft: { name = '', collectionName, imageUrl },
	size = 'medium',
	isChecked = false,
	isVerified = false,
	hasCoverSelector = false,
	isCover = false,
	onClick,
}: Props) => (
	<div
		className={cn(
			'group relative block w-full cursor-pointer rounded-lg border-2 border-transparent max-sm:min-w-[200px]',
			isChecked ? 'border-success600' : 'hover:border-[rgba(34,197,94,0.2)]',
		)}
		onClick={onClick}
	>
		<Artwork size={size} imageUrl={imageUrl} isChecked={isChecked}>
			{hasCoverSelector && <CoverLabel isCover={isCover} />}
		</Artwork>
		<Caption
			size={size}
			name={name}
			collectionName={collectionName}
			isVerified={isVerified}
		/>
	</div>
)
