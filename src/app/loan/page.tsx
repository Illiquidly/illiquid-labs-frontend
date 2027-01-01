import type { Metadata } from 'next'

import { CreateLoanView } from './CreateLoanView'

export const metadata: Metadata = { title: 'Loan NFTs' }

const Page = () => <CreateLoanView />

export default Page
