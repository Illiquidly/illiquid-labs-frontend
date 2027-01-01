import React from 'react'
import Dropzone, { DropzoneProps } from 'react-dropzone'

export interface FileDropZoneProps extends Omit<DropzoneProps, 'children'> {
	children?: React.ReactNode | React.ReactNode[]
}

function FileDropZone({ children, ...dropzoneProps }: FileDropZoneProps) {
	return (
		<Dropzone {...dropzoneProps}>
			{({ getRootProps, getInputProps }) => (
				<div
					{...getRootProps()}
					className='flex bg-[rgba(255,255,255,0.05)] border border-dashed border-[rgba(255,255,255,0.2)] rounded-button flex-1'
				>
					<input {...getInputProps()} />
					{children}
				</div>
			)}
		</Dropzone>
	)
}

export default FileDropZone
