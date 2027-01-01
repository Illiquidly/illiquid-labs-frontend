import { parseAsStringLiteral, useQueryState } from 'nuqs'

import { ACTIVITY_TYPE, FEATURE_TYPE } from './constants'

const parseAsActivity = parseAsStringLiteral(
	Object.values(ACTIVITY_TYPE),
).withDefault(ACTIVITY_TYPE.INCOMING)

const parseAsFeature = parseAsStringLiteral(
	Object.values(FEATURE_TYPE),
).withDefault(FEATURE_TYPE.TRADE)

/** Selected dashboard tabs, kept in the URL. */
export const useDashboardTabs = () => {
	const [activityType, setActivityType] = useQueryState(
		'activityType',
		parseAsActivity,
	)
	const [featureType, setFeatureType] = useQueryState(
		'featureType',
		parseAsFeature,
	)

	return { activityType, setActivityType, featureType, setFeatureType }
}
