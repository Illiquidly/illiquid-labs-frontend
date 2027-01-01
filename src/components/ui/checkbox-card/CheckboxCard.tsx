import { withForwardRef } from 'hoc'
import React from 'react'
import { cn } from 'utils/cn'
import Checkbox from '../checkbox/Checkbox'

interface CheckboxCardProps
	extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'title'> {
	forwardedRef?: React.RefObject<HTMLInputElement>
	title?: string | React.ReactNode
	extra?: string | React.ReactNode
	variant?: 'small' | 'medium'
}

function CheckboxCard({
	title,
	extra,
	style,
	forwardedRef,
	variant,
	...inputProps
}: CheckboxCardProps) {
	const inputRef = React.useRef<HTMLInputElement>(null)

	React.useImperativeHandle(
		forwardedRef,
		() => inputRef.current as HTMLInputElement
	)
	return (
		<div
			style={style}
			className={cn(
				'flex flex-1 bg-dark300 border border-dark500 shadow-small rounded-button w-full flex-row items-center justify-between',
				variant === 'small' && 'px-[17px] py-5 gap-2',
				variant === 'medium' && 'px-[18px] py-[15.5px] gap-4'
			)}
		>
			<Checkbox ref={inputRef} {...inputProps} />
			<div
				style={{ cursor: 'pointer' }}
				className='flex'
				onClick={() => inputRef?.current?.click()}
			>
				{typeof title === 'string' ? (
					<div
						className={cn(
							"flex-1 font-[Inter] not-italic font-semibold",
							variant === 'small' && 'text-sm leading-6',
							variant === 'medium' && 'text-base leading-[27px]'
						)}
					>
						{title}
					</div>
				) : (
					title
				)}
			</div>
			<div className='flex flex-1 justify-end'>
				{typeof extra === 'string' ? (
					<div
						className={cn(
							"text-end font-[Inter] not-italic font-normal pointer-events-none text-secondary300",
							variant === 'small' && 'text-sm leading-6',
							variant === 'medium' && 'text-base leading-[27px]'
						)}
					>
						{extra}
					</div>
				) : (
					extra
				)}
			</div>
		</div>
	)
}

CheckboxCard.defaultProps = {
	forwardedRef: undefined,
	title: '',
	extra: '',
	variant: 'small',
}

export default withForwardRef<HTMLInputElement, CheckboxCardProps>(CheckboxCard)
