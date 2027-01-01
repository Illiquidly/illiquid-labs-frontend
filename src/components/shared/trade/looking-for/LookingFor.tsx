import Tooltip from 'rc-tooltip'
import React from 'react'
import { useTranslation } from 'next-i18next/pages'

import { Collection } from 'services/api/walletNFTsService'
import { LunaIcon } from 'assets/icons/mixed'
import { cn } from 'utils/cn'

export interface LookingForProps {
	lookingFor: (Partial<Collection> & {
		currency?: string
		amount?: string
	})[]
	lookingForItemsLimit?: number
	hasLookingFor?: boolean
	primary?: boolean
	secondary?: boolean
}

interface LookingForChipProps extends React.HTMLAttributes<HTMLDivElement> {
	primary?: boolean
	secondary?: boolean
	children: React.ReactNode
}

const LookingForChip = React.forwardRef<HTMLDivElement, LookingForChipProps>(
	function LookingForChip(
		{ primary, secondary, children, className, ...props },
		ref
	) {
		return (
			<div
				ref={ref}
				className={cn(
					'flex items-center justify-center',
					primary &&
						'h-[26.6px] rounded-[6.5px] bg-[rgba(255,255,255,0.1)] px-[12.8px] py-1 text-center text-xs font-semibold not-italic tracking-[-0.02em] text-gray700',
					secondary &&
						'h-6 rounded-md bg-dark400 px-[12.8px] py-1 text-center text-base font-semibold not-italic leading-6 tracking-[-0.02em] text-gray600',
					className
				)}
				{...props}
			>
				{children}
			</div>
		)
	}
)

export default function LookingFor({
	lookingFor = [],
	lookingForItemsLimit = 4,
	hasLookingFor = true,
	primary = true,
	secondary = false,
}: LookingForProps) {
	const { t } = useTranslation('common')
	return (
		<div
			className={cn(
				'mt-3 h-[88.6px] flex-col overflow-hidden',
				hasLookingFor ? 'flex' : 'hidden'
			)}
		>
			<div className="text-left font-['Inter'] text-xs font-semibold uppercase not-italic leading-[30px] tracking-[-0.02em] text-natural300">
				{t('common:looking-for')}
			</div>
			<div className='flex flex-wrap gap-[4.3px]'>
				{!lookingFor?.length ? (
					<LookingForChip primary={primary} secondary={secondary}>
						{t('common:any-offer')}
					</LookingForChip>
				) : null}
				{(lookingFor || []).map((value, index) =>
					index < lookingForItemsLimit ? (
						<LookingForChip
							primary={primary}
							secondary={secondary}
							key={JSON.stringify(value)}
						>
							{value.currency && (
								<div className='mr-[5px] flex items-center'>
									<LunaIcon
										width={primary ? '16.2px' : '20px'}
										height={primary ? '16.2px' : '20px'}
									/>
								</div>
							)}
							<div>
								{value.amount
									? `${value.amount} ${value.currency}`
									: value.collectionName}
							</div>
						</LookingForChip>
					) : null
				)}
				{lookingFor?.slice(lookingForItemsLimit).length ? (
					<Tooltip
						overlay={
							<div>
								{lookingFor?.slice(lookingForItemsLimit).map(value => (
									<div key={JSON.stringify(value)}>
										{value.amount
											? `${value.amount} ${value.currency}`
											: value.collectionName}
									</div>
								))}
							</div>
						}
					>
						<LookingForChip primary={primary} secondary={secondary}>
							+{lookingFor?.slice(lookingForItemsLimit).length}
						</LookingForChip>
					</Tooltip>
				) : null}
			</div>
		</div>
	)
}

LookingFor.defaultProps = {
	lookingFor: [],
	lookingForItemsLimit: 4,
	variant: 'primary',
}
