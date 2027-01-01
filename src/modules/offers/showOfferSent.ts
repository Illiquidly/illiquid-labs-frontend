import { MessageModal } from 'components/dialogs/lazyModals'
import { openModal } from 'components/dialogs/openModal'
import { getShortText } from 'utils/js/getShortText'

const ADDRESS_LETTERS = 8

interface Params {
	owner: string
	listingsHref: string
	listingHref: string
}

/** Confirms that an offer on a trade or loan was sent. */
export const showOfferSent = ({ owner, listingsHref, listingHref }: Params) =>
	openModal(MessageModal, {
		title: 'Submit counter offer',
		message: `You’ve successfully sent ${getShortText(owner, ADDRESS_LETTERS)} your offer!`,
		details: 'We’ve sent them a message, so hang tight as they take a look.',
		secondaryAction: { label: 'View All Listings', href: listingsHref },
		primaryAction: { label: 'Go To Listing', href: listingHref },
	})
