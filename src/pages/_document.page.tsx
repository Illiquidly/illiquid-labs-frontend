import Document, { Head, Html, Main, NextScript } from 'next/document'

export default class extends Document {
	render() {
		return (
			<Html lang='en'>
				<Head>
					<meta charSet='utf-8' />
					<meta name='terra-wallet' />
					<link rel='icon' href='/logo.png' />
					<link rel='apple-touch-icon' href='/logo.png' />
					<link rel='shortcut icon' href='/favicon.ico' />
					<meta name='theme-color' content='#000000' />
					<meta
						name='description'
						content='A toolbox for safe exchange, management of Illiquid assets, we deliver solutions to the problems of both builders and users within the Cosmos NFT space.'
					/>
					<link rel='preconnect' href='https://fonts.googleapis.com' />
					<link rel='preconnect' href='https://fonts.gstatic.com' />
					<link
						href='https://fonts.googleapis.com/css2?family=Heebo:wght@400;500&display=swap'
						rel='stylesheet'
					/>
				</Head>
				<body>
					<Main />
					<NextScript />
				</body>
			</Html>
		)
	}
}
