import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

type SearchContextValue = {
  query: string
  setQuery: (value: string) => void
  category: string
  setCategory: (value: string) => void
}

const SearchContext = createContext<SearchContextValue | null>(null)

export function SearchProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')

  const value = useMemo(() => ({ query, setQuery, category, setCategory }), [query, category])

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
}

export function useSearch() {
  const context = useContext(SearchContext)
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider')
  }
  return context
}
