import React from 'react'

import { useOnClickOutside } from 'hooks/react/useOnClickOutside'
import { useAnchoredDropdown } from 'hooks/react/useAnchoredDropdown'
import { AccordionChevronDownIcon } from 'assets/icons/mixed'
import { cn } from 'utils/cn'
import { Button } from '../button'
import { noop } from 'utils/js/noop'

export type SelectOption = {
	label: string
	value: string
}
export interface SelectInputProps {
	error?: boolean
	onChange?: (value: string) => void
	options: SelectOption[]
	value?: string
	defaultOpen?: boolean
	dismissOnOutsideClick?: boolean
	disabled?: boolean
	dropdownReferenceElement?: HTMLDivElement | null
}

const Select = (props: SelectInputProps) => {
	const {
		value = [],
		onChange = noop,
		options = [],
		defaultOpen = false,
		dismissOnOutsideClick = true,
		dropdownReferenceElement,
		...inputProps
	} = props

	const [isDropdownOpen, setIsDropDownOpen] = React.useState(
		inputProps.disabled ? false : defaultOpen
	)
	const [referenceElement, setReferenceElement] =
		React.useState<HTMLButtonElement | null>(null)
	const [dropdownElement, setDropdownElement] =
		React.useState<HTMLDivElement | null>(null)

	const containerRef = React.useRef<HTMLDivElement>(null)
	const dropdownStyle = useAnchoredDropdown(
		dropdownReferenceElement ?? referenceElement,
		dropdownElement
	)

	const handleDropdown = () => {
		if (inputProps.disabled) {
			return
		}
		setIsDropDownOpen(prev => !prev)
	}

	useOnClickOutside(containerRef, () => {
		if (dismissOnOutsideClick) {
			setIsDropDownOpen(false)
		}
	})

	const dropdownOpenClass = isDropdownOpen
		? '!bg-dark400 !shadow-focus !border-primary100'
		: undefined

	return (
		<div className='flex flex-1' ref={containerRef}>
			<Button
				className={cn(dropdownOpenClass)}
				fullWidth
				onClick={() => handleDropdown()}
				variant='select'
				ref={setReferenceElement}
			>
				<div className='flex flex-1 justify-between'>
					<div className="font-[Inter] not-italic font-semibold text-base leading-6">
						{options.find(x => x.value === value)?.label}
					</div>
					<AccordionChevronDownIcon />
				</div>
			</Button>
			{isDropdownOpen && (
				<div ref={setDropdownElement} style={dropdownStyle}>
					<div className='z-dropdown flex flex-col overflow-hidden bg-dark100 max-h-[208px] border border-dark500 rounded-button'>
						<div className='overflow-y-auto'>
							{options.map(({ value: inputValue, label }) => {
								return (
									<div
										onClick={() => {
											onChange(inputValue)
											handleDropdown()
										}}
										className={cn(
											'px-3 py-[14px] flex items-center justify-between hover:bg-dark300 hover:cursor-pointer',
											value === inputValue ? 'bg-primary600' : 'bg-dark100'
										)}
										key={inputValue}
									>
										<div>{label}</div>
									</div>
								)
							})}
						</div>
					</div>
				</div>
			)}
		</div>
	)
}

export default Select
