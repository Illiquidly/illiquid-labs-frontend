import { LunaIcon } from 'assets/icons/mixed'
import { withForwardRef } from 'hoc'
import React from 'react'
import { cn } from 'utils/cn'
import { TextInput, TextInputProps } from '../text-input'

export interface TokenInputProps extends TextInputProps {
	forwardedRef?: React.Ref<HTMLInputElement>
	tokenName?: string
}

export const IconContainer = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('flex min-w-5 min-h-5 hover:opacity-80', className)}
		{...props}
	/>
)

export const TokenChipContainer = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex-1 flex items-center justify-between w-[68px] -mt-[5px] -mr-[10px] -mb-[5px] rounded-md p-1 pr-2 bg-dark500',
			className
		)}
		{...props}
	/>
)

const TokenText = ({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-[Heebo] not-italic font-medium text-sm leading-5",
			className
		)}
		{...props}
	/>
)

function TokenInput(props: TokenInputProps) {
	const { forwardedRef, tokenName, ...inputProps } = props

	return (
		<TextInput
			{...inputProps}
			ref={forwardedRef}
			iconRight={
				<IconContainer>
					<TokenChipContainer>
						<LunaIcon />
						<TokenText>{tokenName}</TokenText>
					</TokenChipContainer>
				</IconContainer>
			}
		/>
	)
}

export default withForwardRef<HTMLInputElement, TokenInputProps>(TokenInput)
