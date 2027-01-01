import localFont from 'next/font/local'

// Served with the app, so text doesn't wait for another host.
export const inter = localFont({
	src: '../assets/fonts/inter-latin.woff2',
	weight: '100 900',
	variable: '--font-inter',
})

export const heebo = localFont({
	src: '../assets/fonts/heebo-latin.woff2',
	weight: '100 900',
	variable: '--font-heebo-latin',
	// Only small labels use it, so it isn't worth a preload.
	preload: false,
})
