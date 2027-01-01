import { useQuery } from '@tanstack/react-query'
import { SUPPORTED_CURRENCIES } from 'constants/useQueryKeys'
import { SupportedCurrenciesService } from 'services/api/supportedCurrenciesService'
import { getChainId } from 'utils/blockchain/terraUtils'

/** Loads supported currencies for the active chain. */
export default function useSupportedCurrencies() {
	const chainId = getChainId()

	const { data: supportedCurrencies } = useQuery({
		queryKey: [SUPPORTED_CURRENCIES, chainId],
		queryFn: async () =>
			SupportedCurrenciesService.getSupportedCurrencies(chainId),
		enabled: Boolean(chainId),
		retry: 5,
	})

	return supportedCurrencies
}
