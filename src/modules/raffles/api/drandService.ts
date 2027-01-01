import { drandClient } from 'utils/http/clients'

export interface DrandResponse {
	round: string
	signature: string
	previousSignature: string
}

interface DrandBeacon {
	round: string
	signature: string
	previous_signature: string
}

const hexToBase64 = (hex: string) => {
	const bytes = (hex.match(/../g) ?? []).map(byte => parseInt(byte, 16))

	return btoa(String.fromCharCode(...bytes))
}

/** Latest public randomness beacon, encoded the way the raffle contract expects it. */
const getRandomness = async (): Promise<DrandResponse> => {
	const beacon = await drandClient.get<DrandBeacon>('public/latest')

	return {
		round: beacon.round,
		signature: hexToBase64(beacon.signature),
		previousSignature: hexToBase64(beacon.previous_signature),
	}
}

export const DrandService = { getRandomness }
