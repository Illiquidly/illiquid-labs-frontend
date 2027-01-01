'use client'

import { Button } from 'components/ui/button/Button'
import { EmptyState } from 'components/ui/EmptyState'

interface Props {
	reset: () => void
}

/** Shown when a page crashes. The header and footer keep working. */
const ErrorPage = ({ reset }: Props) => (
	<EmptyState
		message='Something went wrong while showing this page.'
		action={
			<Button variant='gradient' size='large' onClick={reset}>
				Try again
			</Button>
		}
	/>
)

export default ErrorPage
