import { defineQuery, useQuery } from '@pinia/colada'

export const useRCSBEntryIdsQuery = defineQuery(() => {
  const query = useQuery({
    key: () => ['rcsb', 'entry_ids'],
    query: () =>
      fetch('https://data.rcsb.org/rest/v1/holdings/current/entry_ids').then(
        (res) => res.json(),
      ) as Promise<string[]>,
    staleTime: 1000 * 60 * 60 * 24, // 1 day
  })

  function search(s: string) {
    const upperS = s.toUpperCase()
    return query.data?.value?.filter((id) => id.includes(upperS))
  }

  return { ...query, search }
})
