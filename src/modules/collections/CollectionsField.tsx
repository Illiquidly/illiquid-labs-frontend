import { useController } from 'react-hook-form'

import { ModalCloseIcon } from 'assets/icons/modal/ModalCloseIcon'
import { FieldProps } from 'components/form/types'
import { useFieldError } from 'components/form/useFieldError'
import { MultiSelectInput } from 'components/ui/multi-select/MultiSelectInput'
import { toggleOption } from 'components/ui/multi-select/selection'
import { FilterOption } from 'types/options'
import { useVerifiedCollections } from './useVerifiedCollections'

interface CollectionChipProps {
	name: string
	onRemove: () => void
}

const CollectionChip = ({ name, onRemove }: CollectionChipProps) => (
	<div className='flex h-8 bg-dark100 border border-transparent rounded-md'>
		<div className='flex px-1 py-3 items-center'>
			<div className='flex font-heebo text-sm leading-5 justify-center items-center'>
				{name}
			</div>
			<button
				type='button'
				aria-label={`Remove ${name}`}
				className='flex items-center'
				onClick={onRemove}
			>
				<ModalCloseIcon fill='#395E71' width='20px' height='20px' />
			</button>
		</div>
	</div>
)

interface SelectedCollectionsProps {
	collections: FilterOption[]
	onChange: (collections: FilterOption[]) => void
}

const SelectedCollections = ({
	collections,
	onChange,
}: SelectedCollectionsProps) => (
	<div className='mt-2 flex flex-wrap gap-1'>
		{collections.map(collection => (
			<CollectionChip
				key={collection.value}
				name={collection.label}
				onRemove={() => onChange(toggleOption(collections, collection))}
			/>
		))}
	</div>
)

/** Picks any number of verified collections and lists them below the input. */
export const CollectionsField = ({ name, label, placeholder }: FieldProps) => {
	const { collectionOptions } = useVerifiedCollections()
	const { field } = useController({ name })
	const error = useFieldError(name)
	const collections: FilterOption[] = field.value ?? []

	return (
		<div>
			<label
				htmlFor={name}
				className='block pb-1.5 text-base font-semibold leading-5'
			>
				{label}
			</label>
			<MultiSelectInput
				id={name}
				hasError={Boolean(error)}
				placeholder={placeholder}
				dropdownTitle='Collection name'
				value={collections}
				onBlur={field.onBlur}
				onChange={field.onChange}
				options={collectionOptions}
			/>
			<SelectedCollections collections={collections} onChange={field.onChange} />
		</div>
	)
}
