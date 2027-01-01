import { CheckCircleIcon, CloseIcon, DocumentIcon } from 'assets/icons/mixed'
import { noop } from 'lodash'
import React from 'react'

interface UploadProgressBarProps {
	title?: string
	progress?: number
	onDismiss?: () => void
}

function UploadProgressBar({
	title,
	progress,
	onDismiss,
}: UploadProgressBarProps) {
	return (
		<div className='flex flex-1 items-center px-5 py-[18px] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] shadow-[0px_1px_2px_rgba(0,0,0,0.06),0px_1px_3px_rgba(0,0,0,0.1)] rounded-button'>
			<div className='flex flex-1 gap-5'>
				<div className='flex items-center'>
					{(progress ?? 0) < 100 ? <DocumentIcon /> : <CheckCircleIcon />}
				</div>
				<div className='flex flex-col flex-1'>
					<div className='flex flex-1 items-center gap-3'>
						<div className="font-[Inter] not-italic font-normal text-sm leading-5 text-[rgba(255,255,255,0.7)]">
							{title}
						</div>
						<button type='button' onClick={onDismiss} className='p-0'>
							<div className='flex bg-gray400 rounded-full p-[5px]'>
								<CloseIcon width={10} height={10} />
							</div>
						</button>
					</div>
					<div className='flex flex-1 items-center'>
						<div className='flex bg-[rgba(255,255,255,0.05)] rounded-xl overflow-hidden h-2 w-full'>
							<div
								className='flex'
								style={{
									width: `${progress ?? 0}%`,
									background:
										(progress ?? 0) < 100 ? '#4A87FF' : '#22C55E',
								}}
							/>
						</div>

						<div>
							<div className="font-[Inter] not-italic font-medium text-sm leading-5 ml-1">
								{`${progress}%`}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

UploadProgressBar.defaultProps = {
	title: '',
	progress: 0,
	onDismiss: noop,
}

export default UploadProgressBar
