import React from 'react'
import { cn } from 'utils/cn'

type SwitchProps = React.InputHTMLAttributes<HTMLInputElement>

const Switch = React.forwardRef<HTMLInputElement, SwitchProps>((props, ref) => {
	const { checked, disabled } = props
	const inputRef = React.useRef<HTMLInputElement>(null)

	const handleClick = () => inputRef?.current?.click()

	React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement)

	return (
		<div
			className={cn(
				'inline-flex',
				disabled ? 'cursor-not-allowed' : 'cursor-pointer'
			)}
			onClick={handleClick}
		>
			<input
				{...props}
				type='checkbox'
				ref={inputRef}
				className='h-0 m-0 opacity-0 p-0 absolute w-0 -z-[9999]'
			/>
			<div
				className={cn(
					'border border-transparent w-9 h-5 rounded-[15.5px] flex justify-start items-center p-0.5 box-border hover:border-primary600 hover:shadow-focus',
					checked ? 'bg-primary100' : 'bg-dark300'
				)}
			>
				<div
					className={cn(
						'w-4 h-4 rounded-xl transition-[0.4s] shadow-[0px_1px_3px_rgba(16,24,40,0.1),0px_1px_2px_rgba(16,24,40,0.06)]',
						checked ? 'bg-white translate-x-[15px]' : 'bg-dark500'
					)}
				/>
			</div>
		</div>
	)
})

export default Switch
