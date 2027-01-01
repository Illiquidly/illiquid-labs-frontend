'use client'

import NiceModal from '@ebay/nice-modal-react'
import { QueryClientProvider } from '@tanstack/react-query'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import { ReactNode, useState } from 'react'

import { WalletLoader } from 'modules/wallet/WalletLoader'
import { createQueryClient } from 'utils/query/queryClient'

interface Props {
	children: ReactNode
}

export const Providers = ({ children }: Props) => {
	// Created per mount, so requests on the server never share a cache.
	const [queryClient] = useState(createQueryClient)

	return (
		<NuqsAdapter>
			<QueryClientProvider client={queryClient}>
				<NiceModal.Provider>{children}</NiceModal.Provider>
				<WalletLoader />
			</QueryClientProvider>
		</NuqsAdapter>
	)
}
