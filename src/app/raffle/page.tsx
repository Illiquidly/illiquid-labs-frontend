import type { Metadata } from 'next'

import { CreateRaffleView } from './CreateRaffleView'

export const metadata: Metadata = { title: 'Raffle NFTs' }

const Page = () => <CreateRaffleView />

export default Page
