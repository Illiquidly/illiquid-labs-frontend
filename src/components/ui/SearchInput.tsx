import { InputSearchIcon } from 'assets/icons/mixed/InputSearchIcon'
import { TextInput } from './TextInput'

interface Props {
	value: string
	onChange: (search: string) => void
}

export const SearchInput = ({ value, onChange }: Props) => (
	<TextInput
		placeholder='Search'
		value={value}
		onChange={event => onChange(event.target.value)}
		iconLeft={
			<div className='flex min-h-5 min-w-5 items-center justify-center hover:opacity-80'>
				<InputSearchIcon />
			</div>
		}
	/>
)
