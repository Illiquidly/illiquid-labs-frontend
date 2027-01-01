export const LOOKING_FOR_TYPE = {
	SPECIFIC: 'SPECIFIC',
	ANY: 'ANY',
} as const

export type LOOKING_FOR_TYPE =
	(typeof LOOKING_FOR_TYPE)[keyof typeof LOOKING_FOR_TYPE]

export const VISIBILITY_TYPE = {
	PUBLIC: 'PUBLIC',
	PRIVATE: 'PRIVATE',
} as const

export type VISIBILITY_TYPE =
	(typeof VISIBILITY_TYPE)[keyof typeof VISIBILITY_TYPE]
