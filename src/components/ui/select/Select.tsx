import React from 'react'

/* eslint-disable no-param-reassign */
import { ModifierPhases } from '@popperjs/core'

import { noop, omit } from 'lodash'
import { usePopper } from 'react-popper'
import { useOnClickOutside } from 'hooks/react/useOnClickOutside'
import { AccordionChevronDownIcon } from 'assets/icons/mixed'
import { cn } from 'utils/cn'
import { Button } from '../button'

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

const Select = (props: SelectInputProps) => {
	const {
		value = [],
		onChange = noop,
		options = [],
		defaultOpen = false,
		dismissOnOutsideClick = true,
		dropdownReferenceElement,
		...inputProps
	} = omit(props, ['children'])

	const [isDropdownOpen, setIsDropDownOpen] = React.useState(
		inputProps.disabled ? false : defaultOpen
	)
	const [referenceElement, setReferenceElement] =
		React.useState<HTMLButtonElement | null>(null)
	const [popperElement, setPopperElement] =
		React.useState<HTMLDivElement | null>(null)

	const containerRef = React.useRef<HTMLDivElement>(null)

	const modifiers = React.useMemo(() => popperModifiers, [])

	const { styles, attributes } = usePopper(
		dropdownReferenceElement ?? referenceElement,
		popperElement,
		{
			modifiers,
		}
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
				<div
					ref={setPopperElement}
					style={{ ...styles.popper, zIndex: 3000 }}
					{...attributes.popper}
				>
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

Select.defaultProps = {
	dropdownReferenceElement: undefined,
}

export default Select
