import { Loader } from 'components/ui'
import { useTranslation } from 'next-i18next/pages'
import React from 'react'
import { cn } from 'utils/cn'

export enum GRID_TYPE {
	SMALL = 0,
	BIG = 1,
}

const listingGridClassByType = {
	[GRID_TYPE.SMALL]:
		'grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-[repeat(auto-fill,minmax(332px,1fr))] sm:gap-x-[25px] sm:gap-y-4 md:grid-cols-[repeat(auto-fill,minmax(245px,1fr))] md:gap-x-[14px] md:gap-y-[18px]',
	[GRID_TYPE.BIG]:
		'grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-[repeat(auto-fill,minmax(332px,1fr))] sm:gap-x-[25px] sm:gap-y-4 md:grid-cols-[repeat(auto-fill,minmax(225px,1fr))] md:gap-x-[14px] md:gap-y-[18px]',
}

interface ListingGridProps {
	gridType?: GRID_TYPE
	isLoading?: boolean
	children: React.ReactNode
}

/** Shared loading state and responsive CSS grid used by trade, loan, and raffle listing pages. */
export function ListingGrid({
	gridType = GRID_TYPE.SMALL,
	isLoading,
	children,
}: ListingGridProps) {
	const { t } = useTranslation()

	if (isLoading) {
		return (
			<div className='mt-[240px] flex items-center justify-center'>
				<Loader loadingText={t('common:loading')} />
			</div>
		)
	}

	return (
		<div
			className={cn(
				'grid overflow-auto md:w-full',
				listingGridClassByType[gridType]
			)}
		>
			{children}
		</div>
	)
}
