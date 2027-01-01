import { LunaIcon } from 'assets/icons/mixed/LunaIcon'
import { Tooltip } from 'components/ui/Tooltip'
import { cn } from 'utils/cn'
import { LookingFor as Wish } from './types'

const CHIP_CLASS =
	'flex items-center justify-center rounded-md px-3 py-1 text-center font-semibold tracking-[-0.02em]'

const ICON_SIZE = '16.2px'

const VARIANTS = {
	card: {
		chip: 'h-7 bg-[rgba(255,255,255,0.1)] text-xs text-gray700',
		visibleCount: 3,
	},
	details: {
		chip: 'h-7 bg-dark400 text-xs text-gray700',
		visibleCount: 4,
	},
}

const getLabel = ({ amount, currency, collectionName }: Wish) =>
	amount ? `${amount} ${currency}` : (collectionName ?? '')

interface WishChipProps {
	wish: Wish
	className: string
}

const WishChip = ({ wish, className }: WishChipProps) => (
	<div className={className}>
		{wish.currency && (
			<div className='mr-1 flex items-center'>
				<LunaIcon width={ICON_SIZE} height={ICON_SIZE} />
			</div>
		)}
		<div>{getLabel(wish)}</div>
	</div>
)

interface HiddenWishesProps {
	wishes: Wish[]
	className: string
}

/** Count of the wishes that don't fit, which lists them on hover. */
const HiddenWishes = ({ wishes, className }: HiddenWishesProps) => (
	<Tooltip
		overlay={
			<div>
				{wishes.map(wish => (
					<div key={getLabel(wish)}>{getLabel(wish)}</div>
				))}
			</div>
		}
	>
		<div className={className}>+{wishes.length}</div>
	</Tooltip>
)

interface Props {
	lookingFor?: Wish[]
	variant?: keyof typeof VARIANTS
}

/** What the owner of a trade wants in return. Wishes that don't fit are in a tooltip. */
export const LookingFor = ({ lookingFor, variant = 'card' }: Props) => {
	const { chip, visibleCount } = VARIANTS[variant]
	const chipClass = cn(CHIP_CLASS, chip)
	const wishes = lookingFor ?? []
	const hiddenWishes = wishes.slice(visibleCount)

	return (
		<div className='mt-3 flex h-22 flex-col overflow-hidden'>
			<div className='text-left font-body text-xs font-semibold uppercase leading-[30px] tracking-[-0.02em] text-natural300'>
				looking for
			</div>
			<div className='flex flex-wrap gap-1'>
				{!wishes.length && <div className={chipClass}>Any offer</div>}
				{wishes.slice(0, visibleCount).map(wish => (
					<WishChip key={getLabel(wish)} wish={wish} className={chipClass} />
				))}
				{hiddenWishes.length > 0 && (
					<HiddenWishes wishes={hiddenWishes} className={chipClass} />
				)}
			</div>
		</div>
	)
}
