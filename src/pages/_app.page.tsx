import NiceModal from '@ebay/nice-modal-react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {
	InfoResponse,
	WalletProvider,
	getInitialConfig,
	useConnectedWallet,
	useLcdClient,
	useWallet,
} from '@terra-money/wallet-kit'
import TerraStationMobileWallet from '@terra-money/terra-station-mobile'

import { AppProps } from 'next/app'
import { NextComponentType, NextPageContext } from 'next/types'
import { NuqsAdapter } from 'nuqs/adapters/next/pages'

import { GoogleAnalytics } from 'components/analytics/GoogleAnalytics'
import blockchain from 'utils/blockchain/terraUtils'
import './styles.css'

import React, { useEffect, useState } from 'react'

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false,
			refetchOnReconnect: false,
			staleTime: 0,
			gcTime: 0,
		},
	},
})

const Main = ({
	Component,
	pageProps,
}: {
	Component: NextComponentType<NextPageContext, any, object>
	pageProps: any
}) => {
	const wallet = useWallet()
	const connectedWallet = useConnectedWallet()
	const lcdClient = useLcdClient()

	blockchain.setWallet(wallet)
	blockchain.setConnectedWallet(connectedWallet)
	blockchain.setLcdClient(lcdClient)

	return (
		<NuqsAdapter>
			<QueryClientProvider client={queryClient}>
				<NiceModal.Provider>
					<GoogleAnalytics />
					<Component {...pageProps} />
				</NiceModal.Provider>
			</QueryClientProvider>
		</NuqsAdapter>
	)
}

const App = (props: AppProps) => {
	const [defaultNetworks, setDefaultNetworks] = useState<InfoResponse | null>(
		null,
	)

	useEffect(() => {
		getInitialConfig().then(networks => setDefaultNetworks(networks))
	}, [])

	if (!defaultNetworks) {
		return null
	}
	return (
		<WalletProvider
			defaultNetworks={defaultNetworks}
			extraWallets={[new TerraStationMobileWallet()]}
		>
			<Main {...props} />
		</WalletProvider>
	)
}

export default App
