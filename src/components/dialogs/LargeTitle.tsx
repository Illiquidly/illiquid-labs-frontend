import { ReactNode } from 'react'

import { CloseButton } from './CloseButton'

interface Props {
	title: string
	/** Button next to the title. Hidden on small screens. */
	action?: ReactNode
	onClose: () => void
}

/** Title inside a dialog, for dialogs without a title bar. */
export const LargeTitle = ({ title, action, onClose }: Props) => (
	<div className='flex items-center'>
		<div className='mr-auto font-body text-[26px] font-bold leading-9 md:text-[34px] md:leading-[48px]'>
			{title}
		</div>
		{action && <div className='mx-3 hidden md:flex'>{action}</div>}
		<CloseButton className='size-10' iconFill='#395e71' onClick={onClose} />
	</div>
)
