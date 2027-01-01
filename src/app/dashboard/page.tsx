import type { Metadata } from 'next'

import { DashboardView } from './DashboardView'

export const metadata: Metadata = { title: 'Dashboard' }

/** The selected tabs are in the URL, so the HTML is different for every query string. */
export const dynamic = 'force-dynamic'

const Page = () => <DashboardView />

export default Page
