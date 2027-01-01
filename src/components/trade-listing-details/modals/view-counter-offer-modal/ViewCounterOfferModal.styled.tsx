import { HTMLAttributes } from 'react'
import { cn } from 'utils/cn'

/** Full-page counter offer modal content. */
export const ModalContent = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('flex flex-col w-full h-full max-w-[1272px]', className)}
		{...props}
	/>
)

/** Counter offer modal header row. */
export const ModalContentHeader = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('flex justify-between items-center', className)}
		{...props}
	/>
)

/** Dimmed overlay behind the counter offer modal. */
export const ModalOverlay = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex w-full h-full bg-black/70 flex-col',
			className
		)}
		{...props}
	/>
)

/** Desktop modal header. */
export const ModalHeader = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'hidden md:flex h-[72px] py-6 px-4 justify-center items-center',
			className
		)}
		{...props}
	/>
)

/** Modal body. */
export const ModalBody = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex bg-dark100 flex-1 p-5 sm:py-6 sm:px-8 md:py-8 md:px-28 rounded-none md:rounded-t-2xl overflow-hidden justify-center',
			className
		)}
		{...props}
	/>
)

/** Modal title. */
export const ModalTitle = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Inter'] not-italic font-bold text-[26px] leading-9 md:text-[34px] md:leading-[48px]",
			className
		)}
		{...props}
	/>
)

/** Wallet address text. */
export const Wallet = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Inter'] not-italic font-bold text-sm leading-5",
			className
		)}
		{...props}
	/>
)

/** Counter trade comment. */
export const CounterTradeComment = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Inter'] not-italic font-normal text-xs leading-4 text-gray700",
			className
		)}
		{...props}
	/>
)

/** Coin amount text. */
export const CoinText = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			"font-['Heebo'] not-italic font-medium text-sm leading-5 text-gray600",
			className
		)}
		{...props}
	/>
)

/** Sort select slot. */
export const SortSelectContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'hidden md:flex flex-1 bg-green-500 max-w-[206px]',
			className
		)}
		{...props}
	/>
)

/** Search field wrapper. */
export const SearchContainer = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('flex flex-1', className)} {...props} />
)

/** NFT cards grid. */
export const NFTCardsGrid = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-2 sm:gap-4 md:gap-8 w-full',
			className
		)}
		{...props}
	/>
)

/** Desktop filters column. */
export const FiltersSection = ({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn(
			'flex-col overflow-auto min-w-[280px] hidden md:flex gap-2',
			className
		)}
		{...props}
	/>
)
