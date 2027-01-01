import { Button } from 'components/ui/button/Button'

interface Action {
	label: string
	isAllowed: boolean
	onClick: () => void
}

interface Props {
	/** Every action of the page, of which a viewer is allowed one at most. */
	actions: Action[]
}

/** The one thing a viewer can do with a listing right now, as a large button below its details. */
export const MainActionButton = ({ actions }: Props) => {
	const action = actions.find(({ isAllowed }) => isAllowed)

	if (!action) {
		return null
	}

	return (
		<div className='flex py-2'>
			<Button
				size='extraLarge'
				fullWidth
				variant='gradient'
				onClick={action.onClick}
			>
				{action.label}
			</Button>
		</div>
	)
}
