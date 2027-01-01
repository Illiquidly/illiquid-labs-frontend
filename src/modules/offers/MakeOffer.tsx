import { ReactNode } from 'react'

import { ArrowLeftIcon } from 'assets/icons/mixed/ArrowLeftIcon'
import { LayoutContainer } from 'components/layout/LayoutContainer'
import { LinkButton } from 'components/ui/LinkButton'
import { Listing } from 'modules/listings/details/listing'
import { ListingGallery } from 'modules/listings/details/ListingGallery'
import { NFTSummary } from 'modules/listings/details/NFTSummary'
import { OwnerCard } from 'modules/listings/details/OwnerCard'
import { useCoverNFT } from 'modules/listings/details/useCoverNFT'
import { ExchangeLine } from './ExchangeLine'

interface BackLinkProps {
	href: string
}

const BackLink = ({ href }: BackLinkProps) => (
	<div className='flex justify-start py-5.5'>
		<LinkButton
			href={href}
			className='h-10 p-3'
			variant='secondary'
			startIcon={<ArrowLeftIcon />}
		>
			Back to Listing
		</LinkButton>
	</div>
)

interface ListingCardProps {
	listing: Listing
}

const ListingCard = ({ listing }: ListingCardProps) => {
	const { nft, pickNFT } = useCoverNFT(listing.cover, listing.nfts)

	return (
		<div className='flex min-w-0 flex-1 flex-col rounded-button border border-dark500 bg-dark300 p-3 shadow-small'>
			<ListingGallery listing={listing} nft={nft} onViewAll={pickNFT} />
			<NFTSummary
				isCompact
				nft={nft}
				isPrivate={Boolean(listing.whitelistedAddress)}
			/>
			<OwnerCard listing={listing} itemClassName='bg-dark400' />
		</div>
	)
}

interface Props {
	title: string
	/** What the offer is for. */
	listing: Listing
	listingHref: string
	onSubmit: () => void
	/** Fields of the offer. */
	children: ReactNode
}

/** Form for an offer, next to the listing it is for. */
export const MakeOffer = ({
	title,
	listing,
	listingHref,
	onSubmit,
	children,
}: Props) => (
	<LayoutContainer>
		<form className='mb-12 flex flex-col' onSubmit={onSubmit}>
			<BackLink href={listingHref} />
			<h1 className='m-0 py-2 font-body text-[26px] font-bold leading-9 md:text-[34px] md:leading-[48px]'>
				{title}
			</h1>

			{/* The offer comes first on mobile and on the right on desktop. */}
			<div className='flex flex-col md:flex-row-reverse'>
				<div className='min-w-0 flex-1'>{children}</div>
				<ExchangeLine />
				<ListingCard listing={listing} />
			</div>
		</form>
	</LayoutContainer>
)
