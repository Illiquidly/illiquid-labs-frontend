import { LunaIcon } from 'assets/icons/mixed/LunaIcon'
import { TextField } from './TextField'
import { FieldProps } from './types'

interface Props extends FieldProps {
	tokenName: string
}

/** Amount input with the token it is in. */
export const TokenField = ({ name, label, placeholder, tokenName }: Props) => (
	<TextField
		name={name}
		label={label}
		placeholder={placeholder}
		iconRight={
			<div className='-my-[5px] -mr-2.5 flex w-[68px] items-center justify-between rounded-md bg-dark500 p-1 pr-2'>
				<LunaIcon />
				<div className='font-heebo text-sm font-medium leading-5'>{tokenName}</div>
			</div>
		}
	/>
)
