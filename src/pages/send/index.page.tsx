import { serverSideTranslations } from 'next-i18next/pages/serverSideTranslations'
import { Redirect } from 'lib/redirect'

export async function getStaticProps({ locale = 'en' }) {
	return {
		props: {
			...(await serverSideTranslations(locale, ['common'])),
			// Will be passed to the page component as props
		},
	}
}

export default Redirect
