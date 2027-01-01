import { ButtonHTMLAttributes, HTMLAttributes } from 'react'
import { Button, ButtonTypeVariants } from 'components/ui'
import { cn } from 'utils/cn'

/** Listings tabs row. */
export const TabsSection = ({
	className,
	maxWidthClassName = 'md:max-w-[230px]',
	...props
}: HTMLAttributes<HTMLDivElement> & { maxWidthClassName?: string }) => (
	<div
		className={cn('flex mt-3 sm:mt-6 md:mt-4', maxWidthClassName, className)}
		{...props}
	/>
)

/** Search and filter controls row. */
export const FiltersSection = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex mt-3 sm:mt-5 md:mt-3 gap-3 min-h-12',
			className
		)}
		{...props}
	/>
)

/** Search input wrapper. */
export const SearchInputContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('flex flex-1 order-1 md:order-2', className)}
		{...props}
	/>
)

/** Filters button wrapper. */
export const FiltersButtonContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('flex order-2 md:order-1', className)} {...props} />
)

/** Desktop grid density switch. */
export const GridSwitchContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('hidden md:flex order-4', className)}
		{...props}
	/>
)

/** Filters button label hidden on small screens. */
export const FiltersButtonLabel = ({
	className,
	...props
}: HTMLAttributes<HTMLSpanElement>) => (
	<span className={cn('hidden md:block', className)} {...props} />
)

/** Unused sort select slot kept for layout compatibility. */
export const SortSelectContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('hidden md:flex order-3 w-[191px] bg-green-500', className)}
		{...props}
	/>
)

/** Listings grid plus optional desktop filters. */
export const ListingsNFTsContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('flex gap-4 mt-3 sm:mt-8 mb-32', className)}
		{...props}
	/>
)

/** Desktop filters column. */
export const DesktopFiltersSection = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'hidden md:flex min-w-[308px] flex-col flex-1',
			className
		)}
		{...props}
	/>
)

/** Secondary filters button used on listings pages. */
export const FilterButton = ({
	className,
	children,
	...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
	fullWidth?: boolean
	variant?: ButtonTypeVariants
}) => (
	<Button
		className={cn('items-center justify-center gap-3', className)}
		variant='secondary'
		fullWidth
		{...props}
	>
		{children}
	</Button>
)

/** Accordion body spacing. */
export const AccordionContentWrapper = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('flex-1 mb-2', className)} {...props} />
)

/** Full-screen filter modal shell. */
export const ModalContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex flex-col w-full min-h-full bg-dark200',
			className
		)}
		{...props}
	/>
)

/** Filter modal header. */
export const ModalHeader = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex justify-end items-center h-[59px] px-6',
			className
		)}
		{...props}
	/>
)

/** Filter modal body. */
export const ModalBody = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex-1 flex flex-col px-6 pb-6 overflow-auto',
			className
		)}
		{...props}
	/>
)

/** Stack of filter groups. */
export const FiltersContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('flex gap-[37px] mt-3 flex-col', className)}
		{...props}
	/>
)

/** Trailing action on a filter row. */
export const FilterAction = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex flex-1 mt-0 items-center justify-end',
			className
		)}
		{...props}
	/>
)

/** Checkbox group in the filter modal. */
export const CheckboxesContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<FiltersContainer className={cn('mt-[45px] flex-1', className)} {...props} />
)

/** Single filter row. */
export const FilterSection = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex items-center h-[27px] justify-between',
			className
		)}
		{...props}
	/>
)

/** Filter row label. */
export const FilterText = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"ml-[19px] font-['Inter'] not-italic font-semibold text-base text-natural50",
			className
		)}
		{...props}
	/>
)

/** Compact icon button used in filter modals. */
export const FilterIconButton = ({
	className,
	children,
	...props
}: ButtonHTMLAttributes<HTMLButtonElement>) => (
	<button
		type='button'
		className={cn(
			'inline-flex items-center justify-center bg-transparent border-0 cursor-pointer text-inherit size-6 p-1',
			className
		)}
		{...props}
	>
		{children}
	</button>
)
