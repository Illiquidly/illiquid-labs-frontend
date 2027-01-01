import { AccordionChevronDownIcon } from 'assets/icons/mixed'
import React from 'react'
import { useOnClickOutside } from 'hooks/react/useOnClickOutside'
import { useAnchoredDropdown } from 'hooks/react/useAnchoredDropdown'
import { cn } from 'utils/cn'
import { Button } from '../button'
import { MultiSelectAccordionInput } from '../multi-select-accordion-input'
import { MultiSelectAccordionInputProps } from '../multi-select-accordion-input/MultiSelectAccordionInput'

interface DropdownMultiselectProps extends MultiSelectAccordionInputProps {
	defaultExpanded?: boolean
	label?: string
	disabled?: boolean
	children?: React.ReactNode
	dropdownReferenceElement?: HTMLDivElement | null
}

function DropdownMultiselect(props: DropdownMultiselectProps) {
	const {
		label = '',
		dismissOnOutsideClick = true,
		defaultExpanded = false,
		dropdownReferenceElement,
		...rest
	} = props

	const [_referenceElement, _setReferenceElement] =
		React.useState<HTMLButtonElement | null>(null)
	const [dropdownElement, setDropdownElement] =
		React.useState<HTMLDivElement | null>(null)

	const containerRef = React.useRef<HTMLDivElement>(null)

	const [expanded, setExpanded] = React.useState(defaultExpanded)
	const dropdownStyle = useAnchoredDropdown(
		dropdownReferenceElement ?? _referenceElement,
		dropdownElement,
	)

	useOnClickOutside(
		containerRef,
		() => dismissOnOutsideClick && setExpanded(false),
	)

	const dropdownOpenClass = expanded
		? '!bg-dark400 !shadow-focus !border-primary100'
		: undefined

	return (
		<div className='flex flex-1' ref={containerRef}>
			<Button
				className={cn(dropdownOpenClass)}
				fullWidth
				onClick={() => setExpanded(prevExpanded => !prevExpanded)}
				variant='select'
				ref={_setReferenceElement}
				disabled={rest.disabled}
			>
				<div className='flex flex-1 justify-between'>
					<div className='font-[Inter] not-italic font-semibold text-base leading-6'>
						{label}
					</div>
					<AccordionChevronDownIcon />
				</div>
			</Button>
			{expanded && (
				<div ref={setDropdownElement} style={dropdownStyle}>
					<MultiSelectAccordionInput {...rest} />
				</div>
			)}
		</div>
	)
}

export default DropdownMultiselect
