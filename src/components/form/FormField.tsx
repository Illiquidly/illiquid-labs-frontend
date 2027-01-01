import { ReactNode } from 'react'

import { HelpOutlineIcon } from 'assets/icons/mixed/HelpOutlineIcon'
import { Tooltip } from 'components/ui/Tooltip'

interface Props {
	/** Id of the control the label belongs to. */
	id: string
	label?: string
	/** Extra explanation behind a question mark next to the label. */
	help?: string
	error?: string
	children: ReactNode
}

/** Label, control and error message of a form field. */
export const FormField = ({ id, label, help, error, children }: Props) => (
	<div className='relative flex flex-1 flex-col pb-6.5'>
		{label && (
			<div className='flex items-center gap-1.5 pb-1.5 text-base font-semibold leading-5'>
				<label htmlFor={id}>{label}</label>
				{help && (
					<Tooltip overlay={help}>
						<button type='button' aria-label={help} className='flex cursor-pointer'>
							<HelpOutlineIcon />
						</button>
					</Tooltip>
				)}
			</div>
		)}
		{children}
		<div className='absolute bottom-1 left-0 text-sm text-error100'>{error}</div>
	</div>
)
