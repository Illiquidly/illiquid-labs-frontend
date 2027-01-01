type ButtonTypeVariants =
	| 'primary'
	| 'secondary'
	| 'ghost'
	| 'destructive'
	| 'dark'
	| 'gradient'
	| 'select'

type ButtonSizeVariants = 'small' | 'medium' | 'large' | 'extraLarge'

/** Shared layout classes for Button and LinkButton. */
export const BUTTON_BASE_CLASS =
	'select-none flex items-center justify-center rounded-button'

/** Size classes matching theme.buttons.sizes. */
export const BUTTON_SIZE_CLASS: Record<ButtonSizeVariants, string> = {
	small: 'px-4 py-2 font-semibold text-sm leading-5',
	medium: 'px-4 py-2.5 font-semibold text-sm leading-5',
	large: 'px-5 py-2 font-medium text-lg leading-[30px]',
	extraLarge: 'px-6 py-3 font-semibold text-lg leading-[30px]',
}

const DISABLED_CLASS =
	'disabled:cursor-not-allowed disabled:bg-dark400 disabled:shadow-inset disabled:text-dark500 disabled:border-none'

/** Variant classes matching theme.buttons. */
export const BUTTON_VARIANT_CLASS: Record<ButtonTypeVariants, string> = {
	primary: `bg-primary100 shadow-inset hover:cursor-pointer hover:bg-primary200 hover:shadow-[inset_0px_-1px_0px_1px_rgba(15,58,81,0.3)] active:cursor-pointer active:bg-primary200 active:shadow-focus ${DISABLED_CLASS}`,
	secondary: `bg-dark300 border border-solid border-dark500 shadow-inset-blue hover:cursor-pointer hover:bg-dark400 hover:border hover:border-solid hover:border-dark500 active:cursor-pointer active:bg-dark400 active:shadow-focus ${DISABLED_CLASS}`,
	ghost: `bg-dark400 border border-solid border-primary100 shadow-inset-blue hover:cursor-pointer hover:bg-[rgba(45,115,255,0.3)] hover:border hover:border-solid hover:border-primary100 hover:shadow-none active:cursor-pointer active:bg-primary100 ${DISABLED_CLASS}`,
	destructive: `bg-error100 shadow-inset hover:cursor-pointer hover:bg-error100 hover:shadow-[0px_0px_0px_4px_rgba(224,63,63,0.3)] active:cursor-pointer active:bg-error300 ${DISABLED_CLASS}`,
	dark: `bg-dark500 rounded-button border-2 border-solid border-dark500 hover:cursor-pointer hover:bg-[#4F798E] hover:border-2 hover:border-solid hover:border-primary200 hover:shadow-focus active:cursor-pointer active:bg-dark300 active:border-2 active:border-solid active:border-dark300 active:shadow-inset ${DISABLED_CLASS}`,
	gradient: `border-0 bg-primary90 shadow-inset hover:cursor-pointer hover:bg-primary90 hover:shadow-focus active:cursor-pointer active:bg-primary90 active:border active:border-solid active:border-dark300 active:shadow-inset disabled:cursor-not-allowed disabled:bg-dark300 disabled:bg-none disabled:shadow-inset disabled:text-dark500 disabled:border-none`,
	select: `bg-dark300 border border-solid border-dark500 shadow-inset-blue hover:cursor-pointer hover:bg-dark400 hover:border hover:border-solid hover:border-dark500 active:cursor-pointer active:bg-dark400 active:shadow-focus active:border-primary100 ${DISABLED_CLASS}`,
}

/** Disabled look for non-button elements such as LinkButton. */
export const BUTTON_DISABLED_CLASS =
	'cursor-not-allowed bg-dark400 shadow-inset text-dark500 border-none'
