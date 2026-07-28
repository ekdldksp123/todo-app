import { useCallback } from 'react'
import { getAllTodos } from '../api'
import { getSearchFilter } from '../libs/searchFilterStorage'
import { filterTodos as applyFilter } from '../libs/filterTodos'

export const useTodoSearch = () => {
  const filterTodos = useCallback(async () => {
    const data = (await getAllTodos()) ?? []
    return applyFilter(data, getSearchFilter())
  }, [])

  return { filterTodos }
}
