import React, { forwardRef, InputHTMLAttributes, ReactElement } from 'react'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
	value: string
	title: string
	subtitle?: string
	Image: ReactElement
}

export const RadioCard = forwardRef<HTMLInputElement, Props>((props, ref) => {
	const { value, subtitle, title, Image } = props

	const inputRef = React.useRef<HTMLInputElement>(null)

	React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement)

	return (
		<div
			className='flex flex-1 flex-col items-center justify-center rounded-button border-2 border-secondary400 cursor-pointer relative transition-[background-color] duration-200 ease-in hover:bg-primary600 bg-dark100 py-[46px]'
			onClick={() => inputRef?.current?.click()}
		>
			<input
				ref={inputRef}
				type='radio'
				{...props}
				value={value}
				className='opacity-0 absolute inset-0 cursor-pointer'
			/>
			{Image}
			<h4 className="font-[Heebo] text-base leading-6 font-medium text-center pt-1 px-3 text-natural50">
				{title}
			</h4>
			{subtitle && (
				<p className="font-[Heebo] text-sm leading-5 font-normal text-center py-1 px-3 text-natural200">
					{subtitle}
				</p>
			)}
		</div>
	)
})

RadioCard.defaultProps = {
	subtitle: '',
}
