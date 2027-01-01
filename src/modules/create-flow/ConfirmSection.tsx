import { ReactNode } from 'react'

import { useFlow } from './flowContext'

interface Props {
	title: ReactNode
	/** Step where the value can be changed. */
	editStep: number
	children: ReactNode
}

/** One entered value on the confirmation step, with a link back to where it was entered. */
export const ConfirmSection = ({ title, editStep, children }: Props) => {
	const { goToStep } = useFlow()

	return (
		<section className='pb-6'>
			<div className='flex items-baseline justify-between'>
				<h3 className='m-0 pb-3 text-base font-semibold leading-6 text-gray1000'>
					{title}
				</h3>
				<button
					type='button'
					className='pl-3 font-heebo text-sm font-medium leading-5 text-primary400 underline'
					onClick={() => goToStep(editStep)}
				>
					Edit
				</button>
			</div>
			<div className='flex flex-wrap gap-x-1 gap-y-2'>{children}</div>
		</section>
	)
}
