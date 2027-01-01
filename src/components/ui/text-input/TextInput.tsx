import { AlertCircleIcon } from 'assets/icons/16pt'
import React from 'react'
import { cn } from 'utils/cn'

export interface TextInputProps
	extends React.InputHTMLAttributes<HTMLInputElement> {
	error?: boolean
	fieldError?: string
	iconLeft?: React.ReactNode
	iconRight?: React.ReactNode
}

const inputContainerClass = (error?: boolean, disabled?: boolean) =>
	cn(
		'min-h-[42px] inline-flex items-center relative w-full border-[1.5px] px-[14px] py-[10px] bg-dark400 rounded-button',
		error ? 'border-error100' : 'border-dark500',
		disabled && 'cursor-not-allowed border-[1.5px] border-dark500',
		'hover:cursor-pointer hover:m-0 hover:outline-none',
		error ? 'hover:border-error100' : 'hover:border-primary100',
		'focus:outline-0 focus-within:shadow-[0px_1px_2px_rgba(16,24,40,0.05),0px_0px_0px_4px_rgba(63,138,224,0.18)] focus-within:outline-0',
		error ? 'focus:border-error100 focus-within:border-error100' : 'focus:border-primary100 focus-within:border-primary100',
		'active:outline-none active:m-0 active:shadow-[rgba(0,0,0,0.8)_0_1px]',
		error ? 'active:border-error100' : 'active:border-primary100'
	)

export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
	(props, ref) => {
		const { children, iconLeft, iconRight, className, ...rest } = props
		const inputRef = React.useRef<HTMLInputElement>(null)

		const handleClick = () => inputRef?.current?.focus()

		React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement)

		return (
			<>
				<div
					className={inputContainerClass(props.error, props.disabled)}
					onClick={handleClick}
				>
					{iconLeft ? (
						<div className='flex pr-2'>{iconLeft}</div>
					) : null}
					<input
						{...rest}
						ref={inputRef}
						className={cn(
							'flex-1 font-[Inter] not-italic font-medium text-sm bg-dark400 border-0 text-natural50 placeholder:text-gray600 placeholder:opacity-100 disabled:cursor-not-allowed focus:outline-none',
							className
						)}
					>
						{children}
					</input>
					{props.error ? <AlertCircleIcon /> : iconRight}
				</div>
			</>
		)
	}
)

export default TextInput
