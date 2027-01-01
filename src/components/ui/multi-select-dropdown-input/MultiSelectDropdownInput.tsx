/* eslint-disable no-param-reassign */
import { ModifierPhases } from '@popperjs/core'
import { CheckboxCheckedIcon } from 'assets/icons/mixed'
import InputDismissIcon from 'assets/icons/mixed/components/InputDismissIcon'
import { noop } from 'lodash'
import React from 'react'
import { usePopper } from 'react-popper'
import { useOnClickOutside } from 'hooks/react/useOnClickOutside'
import { cn } from 'utils/cn'

export type MultiSelectInputOption = {
	label: string
	value: string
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
export interface MultiSelectDropdownInputProps {
	error?: boolean
	options?: MultiSelectInputOption[]
	onChange?: (o: MultiSelectInputOption[]) => void
	value?: MultiSelectInputOption[]
	defaultSearch?: string
	defaultOpen?: boolean
	dropdownTitle?: string
	dismissOnOutsideClick?: boolean
	searchStrategy?: SearchStrategy
}

export interface MultiSelectDropdownInputContainerProps {
	error?: boolean
	disabled?: boolean
}

const popperModifiers = [
	{
		name: 'sameWidth',
		enabled: true,
		phase: 'beforeWrite' as ModifierPhases,
		requires: ['computeStyles'],
		fn({ state }) {
			state.styles.popper.minWidth = `${state.rects.reference.width}px`
		},
		effect({ state }) {
			state.elements.popper.style.minWidth = `${state.elements.reference.offsetWidth}px`
		},
	},
	{
		name: 'offset',
		options: {
			offset: () => [0, 6],
		},
	},
]

const MultiSelectDropdownInput = React.forwardRef<
	HTMLInputElement,
	Spread<
		React.InputHTMLAttributes<HTMLInputElement>,
		MultiSelectDropdownInputProps
	>
>((props, ref) => {
	const {
		children,
		value = [],
		onChange = noop,
		options = [],
		defaultOpen = false,
		defaultSearch = '',
		dropdownTitle = '',
		dismissOnOutsideClick = false,
		searchStrategy = ({ label, inputValue }) =>
			!inputValue || label.toLowerCase().match(`^${inputValue.toLowerCase()}.*$`),
		...inputProps
	} = props

	const [search, setSearch] = React.useState(defaultSearch)
	const [isDropdownOpen, setIsDropDownOpen] = React.useState(
		inputProps.disabled ? false : defaultOpen
	)
	const [referenceElement, setReferenceElement] =
		React.useState<HTMLDivElement | null>(null)
	const [popperElement, setPopperElement] =
		React.useState<HTMLDivElement | null>(null)

	const inputRef = React.useRef<HTMLInputElement>(null)

	const containerRef = React.useRef<HTMLDivElement>(null)

	const modifiers = React.useMemo(() => popperModifiers, [])

	React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement)

	const { styles, attributes } = usePopper(referenceElement, popperElement, {
		modifiers,
	})

	const filteredOptions = React.useMemo(
		() => options.filter(o => searchStrategy({ ...o, inputValue: search })),
		[search, options, searchStrategy]
	)

	const handleClick = () => {
		if (isDropdownOpen || inputProps.disabled) {
			return
		}
		inputRef?.current?.click()
		setIsDropDownOpen(true)
	}

	const onDismiss = () => {
		setSearch('')
		setIsDropDownOpen(false)
	}

	const onCheck = (
		checked,
		option: { value: string | number; label: string }
	) => {
		if (checked) {
			onChange?.(value.filter(o => o.value !== option.value))
			return
		}
		onChange?.([...value, option])
	}

	useOnClickOutside(containerRef, () => dismissOnOutsideClick && onDismiss())

	return (
		<div ref={containerRef} style={{ flex: 1 }}>
			<div
				className={cn(
					'h-[42px] inline-flex w-full border-[1.5px] px-[14px] py-[10px] bg-dark400 rounded-button',
					props.error ? 'border-error100' : 'border-dark500',
					props.disabled && 'cursor-not-allowed border-[1.5px] border-dark500',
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
				ref={setReferenceElement}
			>
				<input
					{...inputProps}
					value={search}
					onChange={e => setSearch(e.target.value)}
					ref={inputRef}
					className="w-full font-[Inter] not-italic font-medium text-sm bg-dark400 border-0 text-natural50 placeholder:text-gray600 placeholder:opacity-100 disabled:cursor-not-allowed focus:outline-none"
				>
					{children}
				</input>
				<div className='flex min-w-5 min-h-5 hover:opacity-80'>
					{isDropdownOpen && (
						<div
							className='flex-1 rounded-full flex items-center justify-center hover:cursor-pointer bg-dark300'
							onClick={onDismiss}
						>
							<InputDismissIcon />
						</div>
					)}
				</div>
				{isDropdownOpen && (
					<div
						ref={setPopperElement}
						style={{ ...styles.popper, zIndex: 3000 }}
						{...attributes.popper}
					>
						<div className='z-dropdown flex flex-col overflow-hidden bg-dark100 max-h-[208px] border border-dark500 rounded-button'>
							<div className='overflow-scroll'>
								{dropdownTitle && (
									<div className='pl-3 pr-3 pt-[18px] pb-2 text-[rgba(255,255,255,0.5)]'>
										{dropdownTitle}
									</div>
								)}

								{filteredOptions.map(({ value: inputValue, label }) => {
									const checked = value.some(o => o.value === inputValue)
									return (
										<div
											onClick={() =>
												onCheck(checked, {
													value: inputValue,
													label,
												})
											}
											className={cn(
												'px-3 py-[14px] flex items-center justify-between hover:cursor-pointer',
												checked ? 'bg-primary600' : 'bg-dark100'
											)}
											key={inputValue}
										>
											<div>{label}</div>

											<div className='flex min-w-5 min-h-5 hover:opacity-80'>
												{checked && (
													<div className='flex flex-1 items-center justify-center rounded-full bg-[#2688eb]'>
														<CheckboxCheckedIcon width='9.17px' height='6.25px' />
													</div>
												)}
											</div>
										</div>
									)
								})}
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	)
})

export default MultiSelectDropdownInput
