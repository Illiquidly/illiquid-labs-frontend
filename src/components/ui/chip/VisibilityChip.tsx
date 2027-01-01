import { ReactNode } from 'react'
import { cn } from 'utils/cn'

interface Props {
	icon?: ReactNode
	leftText: string
	rightText: string
	isViewMode?: boolean
}

const chipClass = (isViewMode?: boolean) =>
	cn(
		'flex items-center gap-1 bg-dark100 [filter:drop-shadow(0px_1px_2px_rgba(0,0,0,0.06))_drop-shadow(0px_1px_3px_rgba(0,0,0,0.1))] rounded-[10px] md:rounded-[100px] border-0 sm:border sm:border-solid sm:border-dark500 flex-[0_0_auto] md:flex-[0_1_auto]',
		isViewMode ? 'px-3 py-1.5' : 'px-3 py-1'
	)

export const VisibilityChip = ({
	icon,
	leftText,
	rightText,
	isViewMode,
}: Props) => {
	return (
		<div className='flex [&>div:first-of-type]:rounded-tr-none [&>div:first-of-type]:rounded-br-none [&>div:last-of-type]:rounded-tl-none [&>div:last-of-type]:rounded-bl-none [&>div:last-of-type]:-ml-px [&>div:last-of-type]:break-all [&>div:last-of-type]:shrink max-sm:[&>div:last-of-type]:ml-0.5'>
			<div className={chipClass(isViewMode)}>
				<p className='m-0 font-medium text-base leading-6 text-gray1000 flex items-center gap-2 text-center break-words'>
					{icon}
					{leftText}
				</p>
			</div>

			<div className={chipClass(isViewMode)}>
				<p className='m-0 font-medium text-base leading-6 text-gray1000 flex items-center gap-2 text-center break-words'>
					{rightText}
				</p>
			</div>
		</div>
	)
}

VisibilityChip.defaultProps = {
	icon: undefined,
	isViewMode: true,
}
