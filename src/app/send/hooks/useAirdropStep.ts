import { useFormContext } from 'react-hook-form'

import {
	AIRDROP_INTRO_SUBTITLE,
	SUBTITLE_BY_AIRDROP_TYPE,
} from 'app/send/constants'
import { SendFormValues } from 'app/send/types'

/** Kind of airdrop picked in the surrounding form, and the texts that go with it. */
export const useAirdropStep = () => {
	const {
		watch,
		formState: { isValid },
	} = useFormContext<SendFormValues>()
	const airdropType = watch('airdropType')

	return {
		airdropType,
		title: airdropType ? 'What happens next?' : 'What do you want to do?',
		subtitle: airdropType
			? SUBTITLE_BY_AIRDROP_TYPE[airdropType]
			: AIRDROP_INTRO_SUBTITLE,
		isNextDisabled: !airdropType || !isValid,
	}
}
