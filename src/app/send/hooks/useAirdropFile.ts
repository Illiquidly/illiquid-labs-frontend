import { useDropzone } from 'react-dropzone'
import { useFormContext } from 'react-hook-form'

import { parseAirdropFile } from 'app/send/parseAirdropFile'
import { SendFormValues } from 'app/send/types'
import { useFieldError } from 'components/form/useFieldError'

const MAX_FILE_SIZE_BYTES = 5_000_000

/** Drop area for a CSV file that fills the NFTs and recipients of the surrounding form. */
export const useAirdropFile = () => {
	const { setError, setValue, watch } = useFormContext<SendFormValues>()
	const error = useFieldError('selectedNFTs')
	const [selectedNFTs, fileName] = watch(['selectedNFTs', 'fileName'])

	const showError = (message: string) => setError('selectedNFTs', { message })

	const handleFile = async (file: File) => {
		try {
			const nfts = await parseAirdropFile(file)
			setValue('fileName', file.name)
			setValue('selectedNFTs', nfts, { shouldValidate: true })
		} catch (parseError) {
			showError((parseError as Error).message)
		}
	}

	const { getRootProps, getInputProps } = useDropzone({
		maxFiles: 1,
		maxSize: MAX_FILE_SIZE_BYTES,
		accept: { 'text/csv': ['.csv'] },
		onDropAccepted: ([file]) => handleFile(file),
		onDropRejected: ([rejection]) => showError(rejection.errors[0].message),
	})

	return {
		hasFile: selectedNFTs.length > 0,
		fileName,
		error,
		getRootProps,
		getInputProps,
		removeFile: () => setValue('selectedNFTs', [], { shouldValidate: true }),
	}
}
