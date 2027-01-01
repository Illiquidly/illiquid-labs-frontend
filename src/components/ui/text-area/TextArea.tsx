import React from 'react'
import { AlertCircleIcon } from 'assets/icons/16pt'
import { cn } from 'utils/cn'

export interface TextAreaInputProps
	extends React.InputHTMLAttributes<HTMLTextAreaElement> {
	error?: boolean
}

const textAreaContainerClass = (error?: boolean, disabled?: boolean) =>
	cn(
		'inline-flex w-full border-[1.5px] px-[14px] py-[10px] bg-dark400 rounded-button',
		error ? 'border-error100' : 'border-dark500',
		disabled && 'cursor-not-allowed border-[1.5px] border-dark500',
		'hover:cursor-pointer hover:m-0 hover:outline-none',
		error ? 'hover:border-error100' : 'hover:border-primary100',
		'focus:outline-0 focus-within:shadow-[0px_1px_2px_rgba(16,24,40,0.05),0px_0px_0px_4px_rgba(63,138,224,0.18)] focus-within:outline-0',
		error
			? 'focus:border-error100 focus-within:border-error100'
			: 'focus:border-primary100 focus-within:border-primary100',
		'active:outline-none active:m-0 active:shadow-[rgba(0,0,0,0.8)_0_1px]',
		error ? 'active:border-error100' : 'active:border-primary100'
	)

export const TextArea = React.forwardRef<
	HTMLTextAreaElement,
	TextAreaInputProps
>((props, ref) => {
	const { children, className, ...rest } = props
	const inputRef = React.useRef<HTMLTextAreaElement>(null)

	const handleClick = () => inputRef?.current?.focus()

	React.useImperativeHandle(ref, () => inputRef.current as HTMLTextAreaElement)

	return (
		<div
			className={textAreaContainerClass(props.error, props.disabled)}
			onClick={handleClick}
		>
			<textarea
				{...rest}
				ref={inputRef}
				className={cn(
					'resize-none flex-1 font-[Inter] not-italic font-medium text-sm bg-dark400 border-0 text-natural50 placeholder:text-gray600 placeholder:opacity-100 disabled:cursor-not-allowed focus:outline-none',
					className
				)}
			>
				{children}
			</textarea>
			{props.error && <AlertCircleIcon />}
		</div>
	)
})

export default TextArea
