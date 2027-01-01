import { ReactNode } from 'react'

interface Props {
	title: string
	details?: string
	icon?: ReactNode
}

/** Question or statement at the top of a dialog, with a smaller explanation. */
export const ModalHeading = ({ title, details, icon }: Props) => (
	<div className='flex gap-2'>
		{icon && <div className='min-h-8 min-w-8'>{icon}</div>}
		<div>
			<p className='m-0 mb-1 text-base font-semibold leading-5 text-gray1000'>
				{title}
			</p>
			{details && (
				<p className='m-0 font-heebo text-sm leading-5 text-gray700'>{details}</p>
			)}
		</div>
	</div>
)
