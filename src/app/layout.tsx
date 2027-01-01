import { GoogleAnalytics } from '@next/third-parties/google'
import type { Metadata, Viewport } from 'next'
import { ReactNode } from 'react'

import { Footer } from 'components/layout/Footer'
import { Header } from 'components/layout/header/Header'
import { heebo, inter } from './fonts'
import { Providers } from './providers'
import './styles.css'

export const metadata: Metadata = {
	title: {
		default: 'Illiquid Labs | NFT Infrastructure',
		template: '%s | Illiquid Labs',
	},
	description:
		'A toolbox for safe exchange, management of Illiquid assets, we deliver solutions to the problems of both builders and users within the Cosmos NFT space.',
	icons: { icon: '/logo.png', apple: '/logo.png', shortcut: '/favicon.ico' },
	// Tells the Terra Station extension that it can connect to this page.
	other: { 'terra-wallet': '' },
}

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	themeColor: '#000000',
}

/** Analytics only run where this is configured. */
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

interface Props {
	children: ReactNode
}

const RootLayout = ({ children }: Props) => (
	<html lang='en' className={`${inter.variable} ${heebo.variable}`}>
		<body>
			<Providers>
				<div className='flex min-h-screen w-full flex-col'>
					<Header />
					<main className='pt-[80px]'>{children}</main>
					<Footer />
				</div>
			</Providers>
			{GA_MEASUREMENT_ID && <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />}
		</body>
	</html>
)

export default RootLayout
