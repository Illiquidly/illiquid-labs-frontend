import { ConfirmValues } from './ConfirmValues'
import { DETAILS_STEP } from './constants'

interface Props {
	comment?: string
}

export const ConfirmComment = ({ comment }: Props) => (
	<ConfirmValues
		title='Comments'
		editStep={DETAILS_STEP}
		values={comment ? [{ label: `"${comment}"` }] : []}
		emptyText='No comments specified'
	/>
)
