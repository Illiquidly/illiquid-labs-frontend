import { DateInput } from 'utils/js/date'
import { fromNow } from 'utils/js/fromNow'

interface Props {
	date: DateInput
}

/** "3 days ago". The server's text may be a moment older, so the mismatch is expected. */
export const RelativeTime = ({ date }: Props) => (
	<span suppressHydrationWarning>{fromNow(date)}</span>
)
