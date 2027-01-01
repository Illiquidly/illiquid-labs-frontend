import EmptyBox from 'assets/images/EmptyBox'
import React from 'react'
import { cn } from 'utils/cn'

interface ModalTitleProps extends React.HTMLAttributes<HTMLDivElement> {
	children?: React.ReactNode
}

/** Shared modal heading used by NFT pickers and listing flows. */
export function ModalTitle({ children, className, ...props }: ModalTitleProps) {
	return (
		<div
			className={cn(
				'font-body text-[26px] font-bold leading-9 md:text-[34px] md:leading-[48px]',
				className,
			)}
			{...props}
		>
			{children}
		</div>
	)
}

interface CompactModalContainerProps {
	children: React.ReactNode
}

/** Full-size dimmed overlay used by compact wallet and profile modals. */
export function CompactModalContainer({
	children,
}: CompactModalContainerProps) {
	return (
		<div className='flex min-h-full w-full rounded-xl bg-[rgba(0,0,0,0.7)]'>
			{children}
		</div>
	)
}

interface CompactModalContentProps {
	children: React.ReactNode
}

/** Card body used by compact wallet and profile modals. */
export function CompactModalContent({ children }: CompactModalContentProps) {
	return (
		<div className='relative mt-20 flex flex-col overflow-hidden rounded-xl border border-transparent bg-dark300'>
			{children}
		</div>
	)
}

interface CompactModalHeaderProps {
	children: React.ReactNode
}

/** Header row used by compact wallet and profile modals. */
export function CompactModalHeader({ children }: CompactModalHeaderProps) {
	return (
		<div className='flex h-[59px] items-center justify-between border-b border-dark500 bg-dark200 px-3 text-base font-semibold leading-5'>
			{children}
		</div>
	)
}

interface CompactModalBodyProps {
	children: React.ReactNode
}

/** Scrollable body used by compact wallet and profile modals. */
export function CompactModalBody({ children }: CompactModalBodyProps) {
	return (
		<div className='flex flex-1 flex-col gap-6 overflow-auto px-3 py-6'>
			{children}
		</div>
	)
}

interface CompactModalCloseButtonProps {
	onClick: () => void
	children: React.ReactNode
}

/** Circular close control used by compact wallet and profile modals. */
export function CompactModalCloseButton({
	onClick,
	children,
}: CompactModalCloseButtonProps) {
	return (
		<button
			type='button'
			className='inline-flex items-center justify-center rounded-full bg-dark500 p-1'
			onClick={onClick}
		>
			{children}
		</button>
	)
}

interface PickerModalOverlayProps {
	children: React.ReactNode
}

/** Full-screen overlay used by the NFT picker modals. */
export function PickerModalOverlay({ children }: PickerModalOverlayProps) {
	return (
		<div className='flex h-full w-full flex-col bg-[rgba(0,0,0,0.7)]'>
			{children}
		</div>
	)
}

interface PickerModalContentProps {
	children: React.ReactNode
}

/** Centered content column used by the NFT picker modals. */
export function PickerModalContent({ children }: PickerModalContentProps) {
	return (
		<div className='flex h-full w-full max-w-[1272px] flex-col'>{children}</div>
	)
}

interface PickerModalBodyProps {
	children: React.ReactNode
}

/** Padded body used by the NFT picker modals. */
export function PickerModalBody({ children }: PickerModalBodyProps) {
	return (
		<div className='flex flex-1 justify-center overflow-hidden rounded-none bg-dark100 py-5 pl-5 pr-2.5 sm:py-6 sm:pl-8 sm:pr-5.5 md:rounded-t-2xl md:px-28 md:py-8'>
			{children}
		</div>
	)
}

interface PickerModalContentHeaderProps {
	children: React.ReactNode
}

/** Title row used by the NFT picker modals. */
export function PickerModalContentHeader({
	children,
}: PickerModalContentHeaderProps) {
	return <div className='flex items-center justify-between'>{children}</div>
}

interface PickerSearchContainerProps {
	children: React.ReactNode
}

/** Search field wrapper used by the NFT picker modals. */
export function PickerSearchContainer({
	children,
}: PickerSearchContainerProps) {
	return <div className='flex flex-1'>{children}</div>
}

interface PickerNFTCardsGridProps {
	children: React.ReactNode
}

/** Responsive NFT card grid used by the NFT picker modals. */
export function PickerNFTCardsGrid({ children }: PickerNFTCardsGridProps) {
	return (
		<div className='grid w-full grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-2 sm:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] sm:gap-4 md:gap-8'>
			{children}
		</div>
	)
}

interface PickerFiltersSectionProps {
	children: React.ReactNode
}

/** Desktop collection filters used by the NFT picker modals. */
export function PickerFiltersSection({ children }: PickerFiltersSectionProps) {
	return (
		<div className='hidden min-w-[280px] flex-col gap-2 overflow-auto md:flex'>
			{children}
		</div>
	)
}

interface PickerCloseButtonProps {
	onClick: () => void
	children: React.ReactNode
}

/** 40px close control used by the NFT picker modals. */
export function PickerCloseButton({
	onClick,
	children,
}: PickerCloseButtonProps) {
	return (
		<button
			type='button'
			className='inline-flex h-10 w-10 shrink-0 items-center justify-center p-1'
			onClick={onClick}
		>
			{children}
		</button>
	)
}

interface PickerEmptyStateProps {
	message: string
}

/** Empty illustration and message used when an NFT picker has nothing to show. */
export function PickerEmptyState({ message }: PickerEmptyStateProps) {
	return (
		<div className='flex min-h-[320px] flex-1 flex-col items-center justify-center gap-4 px-4 text-center sm:min-h-[400px] sm:gap-6'>
			<EmptyBox />
			<div className='max-w-[524px] font-body text-base font-normal leading-6 text-gray1000 sm:text-2xl sm:leading-8'>
				{message}
			</div>
		</div>
	)
}
