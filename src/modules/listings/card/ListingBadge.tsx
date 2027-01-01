import { Badge } from 'components/ui/Badge'
import { OverflowTip } from 'components/ui/OverflowTip'

export interface BadgeContent {
	label: string
	/** Background color. */
	className?: string
}

interface Props {
	/** Missing when the backend reports a state this version doesn't know. */
	badge?: BadgeContent
}

/** Small colored label on a listing, e.g. its state or number of NFTs. */
export const ListingBadge = ({ badge }: Props) =>
	badge && (
		<div className='ml-1 flex max-h-[18px]'>
			<OverflowTip>
				<Badge className={badge.className}>{badge.label}</Badge>
			</OverflowTip>
		</div>
	)
