import { CloseIcon } from 'assets/icons/action'
import React from 'react'
import { cn } from 'utils/cn'

interface Props {
	children: React.ReactNode
	onClick?: () => void
	isViewMode?: boolean
	flexGrowItems?: boolean
}

export const Chip = ({
	children,
	onClick,
	isViewMode,
	flexGrowItems,
}: Props) => {
	return (
		<div
			className={cn(
				'flex items-center gap-1 bg-dark100 [filter:drop-shadow(0px_1px_2px_rgba(0,0,0,0.06))_drop-shadow(0px_1px_3px_rgba(0,0,0,0.1))] rounded-[10px] md:rounded-[100px] border-0 sm:border sm:border-solid sm:border-dark500 flex-[0_0_auto] md:flex-[0_1_auto]',
				isViewMode ? 'px-3 py-1.5' : 'px-3 py-1',
				flexGrowItems && 'grow shrink justify-center'
			)}
		>
			{isViewMode ? (
				<p className='m-0 font-medium text-base leading-6 text-gray1000 flex items-center gap-2 text-center break-words'>
					{children}
				</p>
			) : (
				<p className='m-0 font-medium text-sm leading-5 text-gray1000 flex items-center'>
					{children}
				</p>
			)}
			{onClick && (
				<div
					onClick={onClick}
					className='h-5 cursor-pointer rounded-full md:rounded-none bg-dark500 md:bg-transparent [&_path]:stroke-gray1000 md:[&_path]:stroke-dark500 [&_path]:w-[10px] [&_path]:transition-[stroke] [&_path]:duration-200 [&_path]:ease-in hover:[&_path]:stroke-gray1000'
				>
					<CloseIcon />
				</div>
			)}
		</div>
	)
}

Chip.defaultProps = {
	onClick: undefined,
	isViewMode: false,
	flexGrowItems: false,
}
