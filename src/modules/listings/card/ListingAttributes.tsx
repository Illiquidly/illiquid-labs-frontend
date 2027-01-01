import { ReactNode } from 'react'

import { OverflowTip } from 'components/ui/OverflowTip'
import { cn } from 'utils/cn'

export interface ListingAttribute {
	label: string
	value: ReactNode
	icon?: ReactNode
	isLabelAtEnd?: boolean
}

interface AttributeProps {
	attribute: ListingAttribute
	isCompact: boolean
}

const Attribute = ({ attribute, isCompact }: AttributeProps) => {
	const { label, value, icon, isLabelAtEnd } = attribute

	return (
		<div className='flex flex-col'>
			<div
				className={cn(
					'mb-1 flex text-left font-semibold leading-[17px] tracking-[-0.02em] text-gray600',
					isCompact ? 'text-xs' : 'text-sm',
					isLabelAtEnd && 'self-end',
				)}
			>
				{label}
			</div>
			<div
				className={cn(
					'flex items-center overflow-hidden text-left font-semibold leading-[19px] text-gray1000',
					isCompact ? 'text-sm' : 'text-base',
				)}
			>
				<OverflowTip>
					<div>{value}</div>
				</OverflowTip>
				{icon && <div className='ml-2'>{icon}</div>}
			</div>
		</div>
	)
}

interface Props {
	rows: ListingAttribute[][]
	/** Smaller text for the dense grid. */
	isCompact?: boolean
	/** Height of all rows together, so that cards line up. */
	className: string
}

/** Rows of labelled values on a listing card, e.g. the ticket price. */
export const ListingAttributes = ({
	rows,
	isCompact = false,
	className,
}: Props) => (
	<div className={cn('flex flex-col gap-1.5', className)}>
		{rows.map(attributes => (
			<div
				key={attributes[0].label}
				className='flex w-full justify-between rounded-lg border border-transparent bg-dark400 px-3 py-2'
			>
				{attributes.map(attribute => (
					<Attribute
						key={attribute.label}
						attribute={attribute}
						isCompact={isCompact}
					/>
				))}
			</div>
		))}
	</div>
)
