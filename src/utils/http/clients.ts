import { API_URL, DRAND_URL } from 'constants/core'
import { createHttpClient } from './httpClient'

export const apiClient = createHttpClient(API_URL)

export const drandClient = createHttpClient(DRAND_URL)
