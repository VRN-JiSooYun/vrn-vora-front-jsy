import { defineQuery, useQuery } from '@pinia/colada'
import { rcsbClient } from '../clients/RCSBClient'

export const useRCSBEntryIdsQuery = defineQuery(() => {
  const query = useQuery({
    key: () => ['rcsb', 'entry_ids'],
    query: () => rcsbClient.getEntryIds(),
    staleTime: 1000 * 60 * 60 * 24, // 1 day
  })

  function search(s: string) {
    const upperS = s.toUpperCase()
    return query.data?.value?.filter((id) => id.includes(upperS))
  }

  return { ...query, search }
})
