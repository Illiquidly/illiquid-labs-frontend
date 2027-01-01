import { VerifiedIcon } from 'assets/icons/16pt/VerifiedIcon'
import { OverflowTip } from 'components/ui/OverflowTip'
import { Tooltip } from 'components/ui/Tooltip'
import { useVerifiedCollections } from 'modules/collections/useVerifiedCollections'
import { NFT } from 'modules/nfts/types'
import { PrivateTradeBadge } from 'modules/trades/PrivateTradeBadge'
import { cn } from 'utils/cn'

interface TitleProps {
	name?: string
	isPrivate: boolean
	isCompact: boolean
}

const Title = ({ name, isPrivate, isCompact }: TitleProps) => (
	<div className='flex flex-1'>
		<div className='flex flex-1'>
			<OverflowTip>
				<h1
					className={cn(
						'm-0 text-[30px] font-bold leading-9 tracking-[-0.02em] text-natural50 sm:text-[50px] sm:leading-[66.7px]',
						isCompact && 'md:text-[30px] md:leading-8',
					)}
				>
					{name}
				</h1>
			</OverflowTip>
		</div>
		{isPrivate && (
			<div className='flex items-center gap-1'>
				<Tooltip overlay='Private trade'>
					<PrivateTradeBadge />
				</Tooltip>
			</div>
		)}
	</div>
)

interface CollectionProps {
	name?: string
	isVerified: boolean
}

const Collection = ({ name, isVerified }: CollectionProps) => (
	<div className='flex'>
		<OverflowTip>
			<div className='text-sm font-medium leading-[30px] tracking-[-0.02em] text-natural300 sm:leading-[14px] md:leading-7'>
				{name}
			</div>
		</OverflowTip>
		{isVerified && (
			<div className='ml-1 mt-1.5'>
				<VerifiedIcon width='17.27px' height='17.27px' />
			</div>
		)}
	</div>
)

interface AttributesProps {
	attributes: NonNullable<NFT['attributes']>
}

/** Traits of an NFT, e.g. its background or rarity. */
const Attributes = ({ attributes }: AttributesProps) => (
	<div className='flex py-2'>
		<div className='flex flex-wrap gap-1'>
			{attributes.map(({ traitType, value }) => (
				<div
					key={`${traitType}_${value}`}
					className='flex flex-col items-center gap-1 rounded-button border border-transparent bg-dark400 p-3 text-left text-xs leading-4'
				>
					<p className='m-0 mb-1 font-semibold uppercase tracking-[-0.02em] text-gray700'>
						{traitType}
					</p>
					<p className='m-0 font-bold text-gray1000'>{value}</p>
				</div>
			))}
		</div>
	</div>
)

interface Props {
	nft?: NFT
	isPrivate?: boolean
	/** Smaller title for the narrow column next to an offer form. */
	isCompact?: boolean
}

/** Name, collection and attributes of the NFT shown on a details page. */
export const NFTSummary = ({
	nft,
	isPrivate = false,
	isCompact = false,
}: Props) => {
	const { isVerified } = useVerifiedCollections()
	const attributes = nft?.attributes ?? []

	return (
		<>
			<div className='flex py-2'>
				<div className='mt-3 flex flex-1 flex-col'>
					<Title name={nft?.name} isPrivate={isPrivate} isCompact={isCompact} />
					<Collection
						name={nft?.collectionName}
						isVerified={isVerified(nft?.collectionAddress)}
					/>
				</div>
			</div>
			{attributes.length > 0 && <Attributes attributes={attributes} />}
		</>
	)
}
