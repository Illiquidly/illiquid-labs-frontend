import '@emotion/react'
import { ExactTheme } from 'constants/theme'

declare module '@emotion/react' {
	export interface Theme extends ExactTheme {}
}
