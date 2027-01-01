/** Seconds a server-side GET stays in the Next.js data cache before it revalidates. */
const SERVER_REVALIDATE_SECONDS = 30

/** A slow backend must not hold up the HTML: past this, the browser fetches instead. */
const SERVER_TIMEOUT_MS = 3000

interface HttpErrorResponse {
	status: number
	data?: { message?: string }
}

/** Error thrown for non-2xx responses. Exposes the response body like the Terra SDK errors do. */
export class HttpError extends Error {
	readonly response: HttpErrorResponse

	constructor(response: HttpErrorResponse) {
		super(response.data?.message ?? `Request failed with ${response.status}`)
		this.name = 'HttpError'
		this.response = response
	}
}

const joinUrl = (baseUrl: string, path: string) =>
	`${baseUrl.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`

const getServerOptions = (method: string): RequestInit => {
	const isServerRead = typeof window === 'undefined' && method === 'GET'

	if (!isServerRead) {
		return {}
	}

	return {
		next: { revalidate: SERVER_REVALIDATE_SECONDS },
		signal: AbortSignal.timeout(SERVER_TIMEOUT_MS),
	}
}

const request = async <T>(method: string, url: string): Promise<T> => {
	const response = await fetch(url, {
		method,
		headers: { Accept: 'application/json' },
		...getServerOptions(method),
	})
	const data = await response.json().catch(() => undefined)

	if (!response.ok) {
		throw new HttpError({ status: response.status, data })
	}

	return data
}

/** Creates a JSON client bound to one host. Server-side reads are cached and time-limited. */
export const createHttpClient = (baseUrl: string) => ({
	get: <T>(path: string) => request<T>('GET', joinUrl(baseUrl, path)),
	patch: <T>(path: string) => request<T>('PATCH', joinUrl(baseUrl, path)),
})
