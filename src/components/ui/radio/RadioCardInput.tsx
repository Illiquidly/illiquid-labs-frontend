import React from 'react'
import { cn } from 'utils/cn'
import withRadioInputGroup from './hoc/withRadioInputGroup'
import { RadioInput } from './Radio'

export const Container = ({
	disabled,
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement> & { disabled?: boolean }) => (
	<div
		className={cn(
			'inline-flex flex-1',
			disabled ? 'cursor-not-allowed' : 'cursor-pointer',
			className
		)}
		{...props}
	/>
)

export const Input = ({
	className,
	...props
}: React.InputHTMLAttributes<HTMLInputElement>) => (
	<input
		className={cn('h-0 m-0 opacity-0 p-0 absolute w-0 -z-[9999]', className)}
		{...props}
	/>
)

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
			'm-px overflow-hidden flex-1 flex px-3 py-[13px] items-center justify-start gap-2 max-sm:gap-3 border border-dark500 shadow-small rounded-button',
			checked ? 'bg-primary600' : 'bg-dark100',
			!disabled &&
				'hover:m-0 hover:border-2 hover:border-primary100 hover:shadow-focus',
			!disabled && (checked ? 'hover:bg-primary600' : 'hover:bg-[#011d2c]'),
			className
		)}
		{...props}
	/>
)

/** Text label used inside radio cards. Kept as a component so Emotion callers can wrap it. */
export const RadioCardText = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
	<div
		ref={ref}
		className={cn('not-italic font-medium text-base leading-6', className)}
		{...props}
	/>
))

RadioCardText.displayName = 'RadioCardText'

type RadioCardProps = React.InputHTMLAttributes<HTMLInputElement> & {
	inputGroup?: any
}

const RadioCardInput = React.forwardRef<HTMLInputElement, RadioCardProps>(
	(props, ref) => {
		const inputRef = React.useRef<HTMLInputElement>(null)
		const { children, inputGroup, ...rest } = props

		const { value: inputGroupValue = '' } = inputGroup

		const checked = props.value?.toString() === inputGroupValue?.toString()

		const handleClick = () => inputRef?.current?.click()

		React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement)

		return (
			<Container disabled={props.disabled} onClick={handleClick}>
				<Background disabled={props.disabled} checked={checked}>
					<RadioInput {...rest} inputGroup={inputGroup} ref={inputRef} />

					{children}
				</Background>
			</Container>
		)
	}
)

RadioCardInput.defaultProps = {
	inputGroup: undefined,
}

export default withRadioInputGroup(RadioCardInput)
