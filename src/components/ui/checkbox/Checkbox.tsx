import React from 'react'
import { CheckboxCheckedIcon, CheckboxDisabledIcon } from 'assets/icons/mixed'
import { withForwardRef } from 'hoc'
import { cn } from 'utils/cn'

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
	backgroundStyle?: React.CSSProperties
	label?: React.ReactNode
	forwardedRef?: React.RefObject<HTMLInputElement>
}

const Checkbox = (props: CheckboxProps) => {
	const { checked, disabled, backgroundStyle = {}, forwardedRef, label } = props
	const inputRef = React.useRef<HTMLInputElement>(null)

	const handleClick = () => inputRef?.current?.click()

	React.useImperativeHandle(
		forwardedRef,
		() => inputRef.current as HTMLInputElement
	)

	const renderIcon = React.useCallback(() => {
		if (disabled) {
			return <CheckboxDisabledIcon />
		}
		if (checked) {
			return <CheckboxCheckedIcon />
		}

		return null
	}, [checked, disabled])

	return (
		<div className='flex'>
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
					style={backgroundStyle}
					className={cn(
						'overflow-hidden w-5 h-5 rounded-md flex justify-center items-center box-border border-2 hover:border-primary200 hover:shadow-focus',
						checked
							? 'border-primary200 bg-primary100'
							: 'border-dark500 bg-dark300'
					)}
				>
					{renderIcon()}
				</div>
			</div>
			<div onClick={() => inputRef?.current?.click()}>{label}</div>
		</div>
	)
}

Checkbox.defaultProps = {
	backgroundStyle: undefined,
	label: undefined,
	forwardedRef: undefined,
}

export default withForwardRef<HTMLInputElement, CheckboxProps>(Checkbox)
