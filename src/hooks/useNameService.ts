import { useQuery } from '@tanstack/react-query'
import {
	NAME_SERVICE_REGISTERED_DOMAINS,
	NAME_SERVICE_REGISTERED_DOMAIN_INFO,
} from 'constants/useQueryKeys'
import { NameServiceContract } from 'services/blockchain/contracts/nameservice'
import { mapWithConcurrency } from 'utils/js/mapWithConcurrency'

const NAME_SERVICE_CONCURRENCY = 5

/** Resolves name-service records for the given wallet addresses. */
export default function useNameService(addresses: string[]) {
	const hasAddresses = addresses.length > 0

	const { data: reverseRecords } = useQuery({
		queryKey: [NAME_SERVICE_REGISTERED_DOMAINS, addresses],
		queryFn: async () => NameServiceContract.reverseRecords(addresses),
		enabled: hasAddresses,
		retry: 5,
	})

	const reverseRecordCount = reverseRecords?.records.length ?? 0

	const { data: nameServiceInfo } = useQuery({
		queryKey: [NAME_SERVICE_REGISTERED_DOMAIN_INFO, addresses, reverseRecords],
		queryFn: async () =>
			mapWithConcurrency(
				reverseRecords?.records ?? [],
				async record => {
					const tokenId = record.record?.tokenId

					if (!tokenId) {
						return null
					}

					return NameServiceContract.getDomainInfo(tokenId)
				},
				NAME_SERVICE_CONCURRENCY,
			),
		enabled: reverseRecordCount > 0,
		retry: 5,
	})

	return nameServiceInfo ?? []
}
