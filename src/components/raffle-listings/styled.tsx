import { HTMLAttributes } from 'react'
import { TabsSection as SharedTabsSection } from 'components/listings-filters'

export {
	AccordionContentWrapper,
	DesktopFiltersSection,
	FilterButton,
	FiltersButtonContainer,
	FiltersButtonLabel,
	FiltersSection,
	GridSwitchContainer,
	ListingsNFTsContainer,
	SearchInputContainer,
	SortSelectContainer,
} from 'components/listings-filters'

/** Raffle listings tabs row with a wider max width. */
export const TabsSection = (props: HTMLAttributes<HTMLDivElement>) => (
	<SharedTabsSection maxWidthClassName='md:max-w-[356px]' {...props} />
)
