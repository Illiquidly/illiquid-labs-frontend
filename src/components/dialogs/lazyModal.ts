import { NiceModalHocProps } from '@ebay/nice-modal-react'
import dynamic from 'next/dynamic'
import { FC } from 'react'

/** A dialog, typed with what it resolves with when it is submitted. */
export type LazyModal<Props extends object, Result> = FC<
	Props & NiceModalHocProps
> & { result?: Result }

/**
 * A dialog that is only downloaded when someone opens it.
 * Called twice, so the result can be named while the props are still inferred.
 */
export const lazyModal =
	<Result = void>() =>
	<Props extends object>(
		load: () => Promise<{ default: FC<Props & NiceModalHocProps> }>,
	) =>
		// `dynamic` always returns a function component, but is typed as any component.
		dynamic(load) as LazyModal<Props, Result>
