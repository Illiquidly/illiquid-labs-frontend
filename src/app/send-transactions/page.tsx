import type { Metadata } from 'next'

import { SendTransactionsView } from './SendTransactionsView'

export const metadata: Metadata = { title: 'Send NFTs' }

const Page = () => <SendTransactionsView />

export default Page
