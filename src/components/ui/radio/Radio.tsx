import React from 'react'
import { cn } from 'utils/cn'
import withRadioInputGroup from './hoc/withRadioInputGroup'

export const Container = ({
	disabled,
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement> & { disabled?: boolean }) => (
	<div
		className={cn(
			'inline-flex',
			disabled ? 'cursor-not-allowed' : 'cursor-pointer',
			className
		)}
		{...props}
	/>
)

export const Input = React.forwardRef<
	HTMLInputElement,
	React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
	<input
		ref={ref}
		className={cn('h-0 m-0 opacity-0 p-0 absolute w-0 -z-[9999]', className)}
		{...props}
	/>
))

Input.displayName = 'Input'

export const Background = ({
	checked,
	disabled,
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement> & {
	checked?: boolean
	disabled?: boolean
}) => (
	<div
		className={cn(
			'overflow-hidden w-5 h-5 rounded-[10px] bg-dark300 flex justify-center items-center box-border border-2',
			checked ? 'border-primary200' : 'border-dark500',
			!disabled && 'hover:border-primary200 hover:shadow-focus',
			disabled && 'bg-dark200 border-2 border-transparent shadow-none',
			className
		)}
		{...props}
	/>
)

export const Knob = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('w-2 h-2 rounded-full bg-primary100', className)}
		{...props}
	/>
)

type RadioProps = React.InputHTMLAttributes<HTMLInputElement> & {
	inputGroup?: any
}

export const RadioInput = React.forwardRef<HTMLInputElement, RadioProps>(
	(props, ref) => {
		const { disabled: disabledByProps, inputGroup, value, ...other } = props

		const { name, onChange, value: inputGroupValue = '' } = inputGroup

		const checked = value?.toString() === inputGroupValue?.toString()

		// We can disable the whole radio group with <RadioInputGroup disabled> or just one input with <RadioInput disabled>
		const disabled = disabledByProps || inputGroup.disabled

		const inputRef = React.useRef<HTMLInputElement>(null)

		const handleClick = () => inputRef?.current?.click()

		React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement)

		return (
			<Container disabled={disabled} onClick={handleClick}>
				<Input
					{...other}
					type='radio'
					ref={inputRef}
					checked={checked}
					disabled={disabled}
					name={name}
					onChange={onChange}
					value={value}
				/>
				<Background disabled={disabled} checked={checked}>
					{checked && <Knob />}
				</Background>
			</Container>
		)
	}
)

RadioInput.defaultProps = {
	inputGroup: undefined,
}

export default withRadioInputGroup(RadioInput)
