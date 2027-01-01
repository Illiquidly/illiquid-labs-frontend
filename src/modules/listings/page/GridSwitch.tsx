import { ChangeEventHandler } from 'react'

import { HIDDEN_INPUT_CLASS } from 'components/ui/controlStyles'
import { cn } from 'utils/cn'

const LARGE_BOX_COUNT = 4
const SMALL_BOX_COUNT = 9

interface GridIconProps {
	isCompact: boolean
	isActive?: boolean
}

/** Grid of 4 large or 9 small boxes. */
const GridIcon = ({ isCompact, isActive = false }: GridIconProps) => (
	<span className='flex h-[35px] w-[35px] items-center justify-center'>
		<span
			className={cn(
				'grid max-h-[22.24px] max-w-[22.24px]',
				isCompact
					? 'grid-cols-[repeat(auto-fill,6.54px)] grid-rows-[repeat(auto-fill,6.54px)] gap-px'
					: 'grid-cols-[repeat(auto-fill,7.12px)] grid-rows-[repeat(auto-fill,7.12px)] gap-1',
			)}
		>
			{Array.from(
				{ length: isCompact ? SMALL_BOX_COUNT : LARGE_BOX_COUNT },
				(_, index) => (
					<span
						key={index}
						className={cn(
							'h-full w-full flex-1 rounded-sm',
							isActive ? 'bg-white' : 'bg-dark100',
						)}
					/>
				),
			)}
		</span>
	</span>
)

interface Props {
	checked: boolean
	onChange: ChangeEventHandler<HTMLInputElement>
}

/** Switches a listings grid between large and small cards. */
export const GridSwitch = ({ checked, onChange }: Props) => (
	<label className='inline-flex cursor-pointer'>
		<input
			type='checkbox'
			aria-label='Small cards'
			checked={checked}
			onChange={onChange}
			className={HIDDEN_INPUT_CLASS}
		/>
		<span className='box-border flex items-center justify-start rounded-md border-[1.5px] border-dark500 bg-dark200 px-1 py-1.5 shadow-[inset_0px_-0.984615px_0px_0.984615px_#0f3a51] hover:bg-dark400 active:bg-dark400 active:shadow-focus peer-focus-visible:shadow-focus'>
			<GridIcon isCompact={false} />
			<GridIcon isCompact />
			<span
				className={cn(
					'absolute h-[35px] w-[35px] rounded-md bg-[#03273a] transition-[0.4s]',
					checked && 'translate-x-[34px]',
				)}
			>
				<GridIcon isCompact={checked} isActive />
			</span>
		</span>
	</label>
)
