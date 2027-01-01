import { EmptyState } from 'components/ui/EmptyState'
import { LinkButton } from 'components/ui/LinkButton'
import { DASHBOARD } from 'constants/routes'

const NotFound = () => (
	<EmptyState
		message='We couldn’t find this page.'
		action={
			<LinkButton href={DASHBOARD} variant='gradient' size='large'>
				Go to Dashboard
			</LinkButton>
		}
	/>
)

export default NotFound
