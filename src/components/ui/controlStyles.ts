import { cn } from 'utils/cn'

interface ControlState {
	hasError?: boolean
	isDisabled?: boolean
}

/** Border, focus ring and error color shared by text, date and select controls. */
export const getControlClass = ({ hasError, isDisabled }: ControlState = {}) =>
	cn(
		'relative inline-flex w-full rounded-button border-[1.5px] bg-dark400 px-3.5 focus-within:shadow-[0px_1px_2px_rgba(16,24,40,0.05),0px_0px_0px_4px_rgba(63,138,224,0.18)]',
		hasError
			? 'border-error100'
			: 'border-dark500 focus-within:border-primary100 hover:border-primary100',
		isDisabled ? 'cursor-not-allowed' : 'cursor-pointer',
	)

export const CONTROL_INPUT_CLASS =
	'w-full flex-1 border-0 bg-dark400 font-body text-sm font-medium text-natural50 placeholder:text-gray600 placeholder:opacity-100 focus:outline-none disabled:cursor-not-allowed'

/** Hides a checkbox or radio behind its custom look, while keyboards and screen readers still reach it. */
export const HIDDEN_INPUT_CLASS =
	'peer absolute -z-[9999] m-0 h-0 w-0 p-0 opacity-0'
