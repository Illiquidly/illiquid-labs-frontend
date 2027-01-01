import { ChangeEventHandler } from 'react'

import { cn } from 'utils/cn'
import { Checkbox } from './Checkbox'

const CARD_CLASS_BY_VARIANT = {
	small: 'px-4 py-5',
	medium: 'px-4.5 py-4',
}

const LABEL_CLASS_BY_VARIANT = {
	small: 'ml-2 text-sm leading-6',
	medium: 'ml-4 text-base leading-[27px]',
}

interface Props {
	title: string
	checked: boolean
	onChange: ChangeEventHandler<HTMLInputElement>
	variant?: keyof typeof CARD_CLASS_BY_VARIANT
}

export const CheckboxCard = ({
	title,
	checked,
	onChange,
	variant = 'small',
}: Props) => (
	<div
		className={cn(
			'flex w-full flex-1 items-center rounded-button border border-dark500 bg-dark300 shadow-small',
			CARD_CLASS_BY_VARIANT[variant],
		)}
	>
		<Checkbox
			checked={checked}
			onChange={onChange}
			label={
				<span
					className={cn(
						'-my-1 font-body font-semibold',
						LABEL_CLASS_BY_VARIANT[variant],
					)}
				>
					{title}
				</span>
			}
		/>
	</div>
)
