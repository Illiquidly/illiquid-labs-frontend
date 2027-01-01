import { InputSearchIcon } from 'assets/icons/mixed'
import InputDismissIcon from 'assets/icons/mixed/components/InputDismissIcon'
import { noop } from 'lodash'
import React from 'react'
import { useOnClickOutside } from 'hooks/react/useOnClickOutside'
import { cn } from 'utils/cn'
import { Checkbox } from '../checkbox'

export type MultiSelectAccordionInputOption = {
	label: string
	value: string
	extraLabel?: string
}

type Spread<L, R> = R & Pick<L, Exclude<keyof L, keyof R>>

type SearchStrategy = ({
	label,
	value,
	inputValue,
}: {
	label: string
	value: string
	inputValue: string
}) => boolean
export interface MultiSelectAccordionInputProps {
	error?: boolean
	options?: MultiSelectAccordionInputOption[]
	onChange?: (o: MultiSelectAccordionInputOption[]) => void
	value?: MultiSelectAccordionInputOption[]
	placeholder?: string
	defaultSearch?: string
	accordionTitle?: string
	dismissOnOutsideClick?: boolean
	searchStrategy?: SearchStrategy
	onDismiss?: () => void
	style?: React.CSSProperties
	dropdownStyle?: React.CSSProperties
}

export interface MultiSelectAccordionInputContainerProps {
	error?: boolean
	disabled?: boolean
}

const MultiSelectAccordionInput = React.forwardRef<
	HTMLInputElement,
	Spread<
		React.InputHTMLAttributes<HTMLInputElement>,
		MultiSelectAccordionInputProps
	>
>((props, ref) => {
	const {
		style,
		children,
		value = [],
		onChange = noop,
		onDismiss = noop,
		options = [],
		defaultSearch = '',
		accordionTitle = '',
		dismissOnOutsideClick = false,
		dropdownStyle,
		placeholder,
		searchStrategy = ({ label, inputValue }) =>
			!inputValue || label.toLowerCase().match(`^${inputValue.toLowerCase()}.*$`),
		...inputProps
	} = props

	const [search, setSearch] = React.useState(defaultSearch)

	const inputRef = React.useRef<HTMLInputElement>(null)

	const containerRef = React.useRef<HTMLDivElement>(null)

	React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement)

	const filteredOptions = React.useMemo(
		() => options.filter(o => searchStrategy({ ...o, inputValue: search })),
		[search, options, searchStrategy]
	)

	const handleClick = () => {
		if (inputProps.disabled) {
			return
		}
		inputRef?.current?.click()
	}

	// eslint-disable-next-line no-underscore-dangle
	const _onDismiss = () => {
		setSearch('')
		onDismiss()
	}

	const handleCheck = (option: { value: string | number; label: string }) => {
		const checked = value.some(o => o.value === option.value)

		if (checked) {
			onChange?.(value.filter(o => o.value !== option.value))
			return
		}
		onChange?.([...value, option])
	}

	useOnClickOutside(containerRef, () => dismissOnOutsideClick && _onDismiss())

	return (
		<div
			style={style}
			ref={containerRef}
			className='flex-1 px-3 py-[18px] flex flex-col gap-4 bg-dark300 border-2 border-dark500 rounded-button'
		>
			<div className='flex mx-1.5'>
				<div
					className={cn(
						'inline-flex w-full border-2 px-[14px] py-[10px] bg-dark400 rounded-button',
						props.error ? 'border-error100' : 'border-dark500',
						props.disabled && 'cursor-not-allowed border-2 border-dark500',
						'hover:m-0 hover:outline-none',
						props.error ? 'hover:border-error100' : 'hover:border-primary100',
						'focus-within:shadow-[0px_1px_2px_rgba(16,24,40,0.05),0px_0px_0px_4px_rgba(63,138,224,0.18)] focus-within:outline-0',
						props.error
							? 'focus-within:border-error100'
							: 'focus-within:border-primary100',
						'active:outline-none active:m-0 active:shadow-[rgba(0,0,0,0.8)_0_1px]',
						props.error ? 'active:border-error100' : 'active:border-primary100'
					)}
					onClick={handleClick}
				>
					<div
						className='flex min-w-5 min-h-5 hover:opacity-80 mr-2.5'
						onClick={() => inputRef.current?.focus()}
					>
						<div className='flex-1 flex items-center justify-center hover:cursor-pointer'>
							<InputSearchIcon />
						</div>
					</div>
					<input
						{...inputProps}
						placeholder={placeholder}
						value={search}
						onChange={e => setSearch(e.target.value)}
						ref={inputRef}
						className="w-full font-[Inter] not-italic font-medium text-sm bg-dark400 border-0 text-natural50 placeholder:text-gray600 placeholder:opacity-100 disabled:cursor-not-allowed focus:outline-none"
					>
						{children}
					</input>
					<div className='flex min-w-5 min-h-5 hover:opacity-80'>
						{search && (
							<div
								className='flex-1 rounded-full flex items-center justify-center hover:cursor-pointer bg-dark300'
								onClick={_onDismiss}
							>
								<InputDismissIcon />
							</div>
						)}
					</div>
				</div>
			</div>
			<div className='flex'>
				<div className='ml-1.5 mr-1.5 flex-1 h-px bg-dark500' />
			</div>
			<div className='flex overflow-scroll'>
				<div
					style={dropdownStyle}
					className='w-full max-h-[172px] transition-all duration-[0.35s] ease-in-out flex mx-1.5 justify-start'
				>
					<div className='flex w-full flex-col'>
						<div className='not-italic font-medium text-base leading-6 text-[rgba(255,255,255,0.5)]'>
							{accordionTitle}
						</div>
						{filteredOptions.map(({ value: inputValue, label, extraLabel }) => {
							const checked = value.some(o => o.value === inputValue)
							return (
								<div
									className='flex-1 py-[14px] flex items-center justify-between'
									key={inputValue}
								>
									<div
										className='flex'
										onClick={() =>
											handleCheck({
												value: inputValue,
												label,
											})
										}
									>
										<div className='flex items-center justify-center mr-2.5'>
											<Checkbox onChange={noop} checked={checked} />
										</div>
										<div className='cursor-pointer not-italic font-medium text-base leading-6'>
											{label}
										</div>
									</div>
									<div className='text-end flex-1 not-italic font-normal text-sm leading-6 text-secondary300'>
										{extraLabel}
									</div>
								</div>
							)
						})}
					</div>
				</div>
			</div>
		</div>
	)
})

export default MultiSelectAccordionInput
