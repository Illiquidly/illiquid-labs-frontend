import { useFormContext } from 'react-hook-form'

import { Button } from 'components/ui/button/Button'

/** Submits the surrounding offer form, once it is valid. */
export const ReviewOfferButton = () => {
	const {
		formState: { isValid },
	} = useFormContext()

	return (
		<Button
			disabled={!isValid}
			type='submit'
			variant='gradient'
			size='extraLarge'
		>
			Review Offer
		</Button>
	)
}
