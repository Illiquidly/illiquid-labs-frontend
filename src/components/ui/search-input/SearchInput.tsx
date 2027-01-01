import { InputSearchIcon } from 'assets/icons/mixed'
import React from 'react'
import { cn } from 'utils/cn'
import { TextInput, TextInputProps } from '../text-input'

export type SearchInputProps = TextInputProps

export const IconContainer = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('flex min-w-5 min-h-5 hover:opacity-80', className)}
		{...props}
	/>
)

export const SearchIconContainer = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex-1 flex items-center justify-center hover:cursor-pointer',
			className,
		)}
		{...props}
	/>
)

export default function SearchInput(props: SearchInputProps) {
	const inputRef = React.useRef<HTMLInputElement>(null)

	return (
		<TextInput
			ref={inputRef}
			{...props}
			iconLeft={
				<IconContainer onClick={() => inputRef.current?.focus()}>
					<SearchIconContainer>
						<InputSearchIcon />
					</SearchIconContainer>
				</IconContainer>
			}
		/>
	)
}
