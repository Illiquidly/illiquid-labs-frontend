import { useEffect } from 'react'
import { useRouter } from 'next/router'

export const useRedirect = (param?: string) => {
	const router = useRouter()

	const to = param || router.asPath

	useEffect(() => {
		router.replace(to)
	}, [])

	return null
}

export const Redirect = ({ to }: { to: string }) => {
	useRedirect(to)
	return null
}

export const getRedirect = to => () => {
	useRedirect(to)
	return null
}
