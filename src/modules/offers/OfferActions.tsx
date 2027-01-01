import { Button } from 'components/ui/button/Button'

export interface OfferAction {
	label: string
	isAllowed: boolean
	onClick: () => void
	variant?: 'primary' | 'secondary'
	fullWidth?: boolean
}

interface Props {
	/** Every action on an offer. Only the allowed ones get a button. */
	actions: OfferAction[]
	className: string
}

/** Buttons in an offer's table row. */
export const OfferActions = ({ actions, className }: Props) => (
	<div className={className}>
		{actions
			.filter(({ isAllowed }) => isAllowed)
			.map(({ label, onClick, variant, fullWidth }) => (
				<Button
					key={label}
					variant={variant}
					fullWidth={fullWidth}
					onClick={onClick}
				>
					{label}
				</Button>
			))}
	</div>
)
