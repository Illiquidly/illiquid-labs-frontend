import { cloneElement, ComponentProps, ReactElement, useRef } from 'react'

import { Tooltip } from './Tooltip'

interface Props {
	children: ReactElement<ComponentProps<'div'>>
}

/** Cuts its child off with an ellipsis and shows the full text on hover when it doesn't fit. */
export const OverflowTip = ({ children }: Props) => {
	const elementRef = useRef<HTMLDivElement>(null)

	// Measured on hover. Measuring on mount forced a layout for every label on the page.
	const isOverflowing = () => {
		const element = elementRef.current

		return Boolean(element && element.scrollWidth > element.clientWidth)
	}

	return (
		<Tooltip
			shouldShow={isOverflowing}
			overlay={cloneElement(children, {
				style: { background: 'transparent', color: 'inherit' },
			})}
		>
			{cloneElement(children, {
				ref: elementRef,
				style: {
					...children.props.style,
					whiteSpace: 'nowrap',
					overflow: 'hidden',
					textOverflow: 'ellipsis',
				},
			})}
		</Tooltip>
	)
}
