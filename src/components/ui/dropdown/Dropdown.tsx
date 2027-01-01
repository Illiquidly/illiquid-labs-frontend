import { ReactNode } from 'react'

import { AccordionChevronDownIcon } from 'assets/icons/mixed/AccordionChevronDownIcon'
import { Button } from 'components/ui/button/Button'
import { cn } from 'utils/cn'
import { useDropdown } from './useDropdown'

interface Props {
	label?: string
	/** Opens the content below this element instead of below the button. */
	anchor?: HTMLElement | null
	contentClassName?: string
	/** Content while open. Receives a function that closes it. */
	children: (close: () => void) => ReactNode
}

/** Button that opens something below it. */
export const Dropdown = ({
	label,
	anchor,
	contentClassName,
	children,
}: Props) => {
	const {
		isOpen,
		open,
		close,
		containerRef,
		handleKeyDown,
		setTrigger,
		setDropdown,
		dropdownStyle,
	} = useDropdown({ anchor })

	return (
		<div ref={containerRef} onKeyDown={handleKeyDown} className='flex flex-1'>
			<Button
				ref={setTrigger}
				fullWidth
				variant='select'
				aria-expanded={isOpen}
				className={cn(
					isOpen && '!border-primary100 !bg-dark400 !shadow-focus',
					'text-base leading-6',
				)}
				onClick={isOpen ? close : open}
			>
				<span className='mr-auto'>{label}</span>
				<AccordionChevronDownIcon />
			</Button>
			{isOpen && (
				<div ref={setDropdown} style={dropdownStyle} className={contentClassName}>
					{children(close)}
				</div>
			)}
		</div>
	)
}
