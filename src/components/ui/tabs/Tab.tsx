import React from 'react'
import { cn } from 'utils/cn'
import withRadioInputGroup from '../radio/hoc/withRadioInputGroup'

type TabProps = React.InputHTMLAttributes<HTMLInputElement> & {
	inputGroup?: any
}

const Tab = React.forwardRef<HTMLInputElement, TabProps>((props, ref) => {
	const inputRef = React.useRef<HTMLInputElement>(null)
	const {
		children,
		disabled: disabledByProps,
		inputGroup,
		value,
		...other
	} = props

	const { name, onChange, value: inputGroupValue = '' } = inputGroup

	const checked = props.value?.toString() === inputGroupValue.toString()

	// We can disable the whole radio group with <RadioInputGroup disabled> or just one input with <RadioInput disabled>
	const disabled = disabledByProps || inputGroup.disabled

	const handleClick = () => inputRef?.current?.click()

	React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement)

	return (
		<div
			className={cn(
				'inline-flex flex-1',
				props.disabled ? 'cursor-not-allowed' : 'cursor-pointer'
			)}
			onClick={handleClick}
		>
			<div
				className={cn(
					'overflow-hidden flex-1 flex p-2 items-center justify-center shadow-small rounded-button',
					checked ? 'text-natural50 bg-[#013957]' : 'text-gray600 bg-transparent'
				)}
			>
				<input
					{...other}
					type='radio'
					ref={inputRef}
					checked={checked}
					disabled={disabled}
					name={name}
					onChange={onChange}
					value={value}
					className='h-0 m-0 opacity-0 p-0 absolute w-0 -z-[9999]'
				/>
				<div className='not-italic font-semibold text-sm leading-6'>
					{children}
				</div>
			</div>
		</div>
	)
})

Tab.defaultProps = {
	inputGroup: undefined,
}

export default withRadioInputGroup(Tab)
