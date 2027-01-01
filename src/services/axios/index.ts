import client from 'axios'
import { API_URL, DRAND_URL } from 'constants/core'

export const axios = client.create({
	baseURL: API_URL,
})

export const dRandAxios = client.create({
	baseURL: DRAND_URL,
})
