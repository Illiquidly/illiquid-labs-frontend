import { DropzoneState } from 'react-dropzone'

import { CheckCircleIcon } from 'assets/icons/mixed/CheckCircleIcon'
import { CloseIcon } from 'assets/icons/mixed/CloseIcon'
import { UploadIcon } from 'assets/icons/mixed/UploadIcon'
import { LinkButton } from 'components/ui/LinkButton'
import { SENDER_CSV_TEMPLATE } from 'constants/routes'
import { useAirdropFile } from './hooks/useAirdropFile'

interface UploadedFileProps {
	name: string
	onRemove: () => void
}

const UploadedFile = ({ name, onRemove }: UploadedFileProps) => (
	<div className='flex items-center gap-5 rounded-button border border-white/10 bg-white/5 px-5 py-4.5 shadow-[0px_1px_3px_rgba(0,0,0,0.1)]'>
		<CheckCircleIcon />
		<div className='flex flex-1 flex-col gap-2'>
			<div className='flex items-center gap-3 text-sm leading-5 text-white/70'>
				{name}
				<button
					type='button'
					aria-label='Remove file'
					className='flex rounded-full bg-gray400 p-1'
					onClick={onRemove}
				>
					<CloseIcon width={10} height={10} />
				</button>
			</div>
			<div className='h-2 rounded-xl bg-success100' />
		</div>
	</div>
)

interface DropAreaProps extends Pick<
	DropzoneState,
	'getRootProps' | 'getInputProps'
> {
	error?: string
}

const DropArea = ({ getRootProps, getInputProps, error }: DropAreaProps) => (
	<div
		{...getRootProps()}
		className='flex h-[207px] cursor-pointer flex-col items-center justify-center gap-4 rounded-button border border-dashed border-white/20 bg-white/5'
	>
		<input {...getInputProps()} />
		<div className='flex h-11 w-11 items-center justify-center rounded-full bg-white/10'>
			<UploadIcon />
		</div>
		<div className='flex flex-col items-center gap-2'>
			<div className='text-base leading-6'>Click or drag a file to upload</div>
			<div className='text-sm leading-5 text-gray600'>CSV (max. 5MB)</div>
			{error && <div className='text-sm text-error100'>{error}</div>}
		</div>
	</div>
)

/** Fills the airdrop from a CSV file with one NFT and recipient per row. */
export const AirdropFileUpload = () => {
	const { hasFile, fileName, error, getRootProps, getInputProps, removeFile } =
		useAirdropFile()

	return (
		<div className='pb-6'>
			<div className='mt-5 flex'>
				<LinkButton href={SENDER_CSV_TEMPLATE} variant='secondary'>
					Download a template CSV file
				</LinkButton>
			</div>

			<h2 className='mb-5 mt-11 text-xl font-semibold leading-8 text-natural50'>
				Upload CSV file
			</h2>

			{hasFile ? (
				<UploadedFile name={fileName} onRemove={removeFile} />
			) : (
				<DropArea
					getRootProps={getRootProps}
					getInputProps={getInputProps}
					error={error}
				/>
			)}
		</div>
	)
}
