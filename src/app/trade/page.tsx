import type { Metadata } from 'next'

import { CreateTradeView } from './CreateTradeView'

export const metadata: Metadata = { title: 'Trade NFTs' }

const Page = () => <CreateTradeView />

export default Page
