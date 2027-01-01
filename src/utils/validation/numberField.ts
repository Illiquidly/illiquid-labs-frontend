import * as yup from 'yup'

const emptyToNull = (value: number, originalValue: string) =>
	originalValue.trim() === '' ? null : value

/** Number typed into a text input. An empty input counts as missing, not as 0. */
export const numberField = (typeErrorMessage: string) =>
	yup.number().transform(emptyToNull).typeError(typeErrorMessage)
