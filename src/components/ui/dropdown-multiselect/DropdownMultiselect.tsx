/* eslint-disable no-param-reassign */
import { ModifierPhases } from '@popperjs/core'
import { AccordionChevronDownIcon } from 'assets/icons/mixed'
import React from 'react'
import { usePopper } from 'react-popper'
import { useOnClickOutside } from 'hooks/react/useOnClickOutside'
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
		label,
		dismissOnOutsideClick,
		defaultExpanded,
		dropdownReferenceElement,
		...rest
	} = props

	const [_referenceElement, _setReferenceElement] =
		React.useState<HTMLButtonElement | null>(null)
	const [popperElement, setPopperElement] =
		React.useState<HTMLDivElement | null>(null)

	const containerRef = React.useRef<HTMLDivElement>(null)

	const [expanded, setExpanded] = React.useState(defaultExpanded)

	const modifiers = React.useMemo(
		() => [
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
		],
		[]
	)

	const { styles, attributes } = usePopper(
		dropdownReferenceElement ?? _referenceElement,
		popperElement,
		{
			modifiers,
		}
	)

	useOnClickOutside(
		containerRef,
		() => dismissOnOutsideClick && setExpanded(false)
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
					<div className="font-[Inter] not-italic font-semibold text-base leading-6">
						{label}
					</div>
					<AccordionChevronDownIcon />
				</div>
			</Button>
			{expanded && (
				<div
					ref={setPopperElement}
					style={{ ...styles.popper, zIndex: 3000 }}
					{...attributes.popper}
				>
					<MultiSelectAccordionInput {...rest} />
				</div>
			)}
		</div>
	)
}

export default DropdownMultiselect

DropdownMultiselect.defaultProps = {
	defaultExpanded: false,
	disabled: false,
	label: '',
	children: undefined,
	dropdownReferenceElement: undefined,
	// eslint-disable-next-line react/default-props-match-prop-types
	dismissOnOutsideClick: true,
}
