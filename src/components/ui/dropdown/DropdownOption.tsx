import { ReactNode } from 'react'

import { cn } from 'utils/cn'

interface Props {
	isSelected: boolean
	onSelect: () => void
	className?: string
	children: ReactNode
}

/** Row of a dropdown list. */
export const DropdownOption = ({
	isSelected,
	onSelect,
	className,
	children,
}: Props) => (
	<button
		type='button'
		aria-pressed={isSelected}
		className={cn(
			'w-full cursor-pointer px-3 py-3.5 text-left focus-visible:bg-dark300',
			className,
			isSelected && 'bg-primary600',
		)}
		onClick={onSelect}
	>
		{children}
	</button>
)
