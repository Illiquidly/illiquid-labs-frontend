import { useModal } from '@ebay/nice-modal-react'
import { ReactNode } from 'react'

import { LargeTitle } from 'components/dialogs/LargeTitle'
import { Modal } from 'components/dialogs/Modal'
import { Button } from 'components/ui/button/Button'
import { CheckboxCard } from 'components/ui/CheckboxCard'
import { Loader } from 'components/ui/loader/Loader'
import { isSelected, toggleOption } from 'components/ui/multi-select/selection'
import { SelectCard } from 'modules/nfts/SelectCard'
import { Collection, NFT } from 'modules/nfts/types'
import { NFTFilterBar } from './NFTFilterBar'
import { NFTGrid } from './NFTGrid'
import { NFTFilters, useNFTFilters } from './useNFTFilters'

/** Collections to filter by, next to the NFTs on desktop. */
const CollectionSidebar = ({
	collections: { value, options, onChange },
}: Pick<NFTFilters, 'collections'>) => (
	<div className='hidden min-w-[280px] flex-col gap-2 overflow-auto md:flex'>
		{options.map(option => (
			<div key={option.value} className='max-h-[66px] flex-1'>
				<CheckboxCard
					title={option.label}
					checked={isSelected(value, option)}
					onChange={() => onChange(toggleOption(value, option))}
				/>
			</div>
		))}
	</div>
)

interface Props {
	title: string
	/** Lines under the title, e.g. who made the offer. */
	description?: ReactNode
	nfts: NFT[]
	/** Collections to filter by. */
	collections: Collection[]
	onNFTClick: (nft: NFT) => void
	/** NFTs marked as selected. They are also listed in a tray that can remove them. */
	selectedNFTs?: NFT[]
	action?: { label: string; onClick: () => void }
	/** Adds a sort by name. Without it the NFTs keep their order. */
	isSortable?: boolean
	isLoading?: boolean
}

/** Full-screen NFT gallery with search and collection filters. */
export const NFTBrowser = ({
	title,
	description,
	nfts,
	collections,
	onNFTClick,
	selectedNFTs = [],
	action,
	isSortable = false,
	isLoading = false,
}: Props) => {
	const modal = useModal()
	const { visibleNFTs, filters } = useNFTFilters({
		nfts,
		collections,
		isSortable,
	})

	const actionButton = action && (
		<Button
			fullWidth
			variant='gradient'
			className='font-normal'
			onClick={action.onClick}
		>
			{action.label}
		</Button>
	)

	return (
		<Modal label={title}>
			<div className='flex h-full w-full flex-col bg-black/70'>
				<div className='flex flex-1 justify-center overflow-hidden bg-dark100 py-5 pl-5 pr-2.5 sm:py-6 sm:pl-8 sm:pr-5.5 md:rounded-t-2xl md:px-28 md:py-8'>
					<div className='flex h-full w-full max-w-[1272px] flex-col'>
						<LargeTitle title={title} action={actionButton} onClose={modal.remove} />
						{description}

						<div className='mt-4 flex flex-1 flex-col overflow-auto pr-2.5 sm:mt-8 md:pr-0'>
							<div className='flex flex-1 flex-col md:h-full md:flex-none'>
								<NFTFilterBar filters={filters} action={actionButton} />

								{isLoading ? (
									<div className='flex flex-1 items-center justify-center'>
										<Loader loadingText='loading...' />
									</div>
								) : (
									<div className='mt-4 flex gap-8.5 sm:mt-8 md:mt-9 md:overflow-auto'>
										<CollectionSidebar collections={filters.collections} />
										<NFTGrid
											nfts={visibleNFTs}
											selectedNFTs={selectedNFTs}
											onNFTClick={onNFTClick}
											emptyMessage={
												nfts.length
													? 'No NFTs match your search.'
													: 'There are no NFTs to show.'
											}
										/>
									</div>
								)}
							</div>
						</div>

						{selectedNFTs.length > 0 && (
							<div className='absolute bottom-0 left-0 right-0 mx-auto flex h-[160px] max-w-[288px] justify-center sm:max-w-[424px]'>
								<SelectCard items={selectedNFTs} onRemove={onNFTClick} />
							</div>
						)}
					</div>
				</div>
			</div>
		</Modal>
	)
}
