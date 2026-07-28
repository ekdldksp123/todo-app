import { TodoStatus } from '../types'

export interface SearchFilter {
  keyword?: string
  period?: string
  status?: TodoStatus | 'all'
}

const STORAGE_KEY = 'searchInput'

/** 저장된 검색 필터를 읽는다. 없으면 null. */
export const getSearchFilter = (): SearchFilter | null => {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? (JSON.parse(raw) as SearchFilter) : null
}

/** 검색 필터를 저장한다. */
export const setSearchFilter = (filter: SearchFilter) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filter))
}
